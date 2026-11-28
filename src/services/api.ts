import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios';
import { API_BASE_URL } from '../config/apiConfig';
import { ParsedApiError, RefreshTokenResponse } from '../types/auth';

// Access token lives strictly in memory per API security specification.
// refresh_token, otp_session, password_reset_session, and
// password_reset_authorization are HttpOnly cookies managed by the browser.
let inMemoryAccessToken: string | null = null;
let sessionExpiredHandler: (() => void) | null = null;

export function getAccessToken(): string | null {
  return inMemoryAccessToken;
}

export function setAccessToken(token: string | null): void {
  inMemoryAccessToken = token;
}

export function registerSessionExpiredHandler(handler: () => void): void {
  sessionExpiredHandler = handler;
}

const PUBLIC_AUTH_PATHS = [
  '/auth/login/',
  '/auth/register/',
  '/auth/verify-otp/',
  '/auth/resend-otp/',
  '/auth/token/refresh/',
  '/auth/password/forgot/',
  '/auth/password/resend-otp/',
  '/auth/password/verify-otp/',
  '/auth/password/reset/',
];

function isPublicAuthPath(url?: string): boolean {
  if (!url) return false;
  return PUBLIC_AUTH_PATHS.some((path) => url.includes(path));
}

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();
    if (token && !isPublicAuthPath(config.url)) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let isRefreshing = false;
let refreshSubscribers: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

function notifySubscribers(token: string) {
  refreshSubscribers.forEach(({ resolve }) => resolve(token));
  refreshSubscribers = [];
}

function rejectSubscribers(err: unknown) {
  refreshSubscribers.forEach(({ reject }) => reject(err));
  refreshSubscribers = [];
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isPublicAuthPath(originalRequest.url)
    ) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          refreshSubscribers.push({ resolve, reject });
        }).then((newToken) => {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshRes = await axios.post<RefreshTokenResponse>(
          `${API_BASE_URL}/auth/token/refresh/`,
          undefined,
          {
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' },
            timeout: 15000,
          }
        );

        const newAccessToken = refreshRes.data.access;
        setAccessToken(newAccessToken);
        notifySubscribers(newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newTokenOrFallback(
          newAccessToken
        )}`;
        return api(originalRequest);
      } catch (refreshError) {
        setAccessToken(null);
        rejectSubscribers(refreshError);
        if (sessionExpiredHandler) {
          sessionExpiredHandler();
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

function newTokenOrFallback(token: string): string {
  return token;
}

export function parseApiError(error: unknown): ParsedApiError {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return {
        message: `Unable to reach the local backend server at ${API_BASE_URL}. Confirm that the Django/Docker stack is running and credentials-enabled CORS is configured.`,
        fieldErrors: {},
        status: null,
        isNetworkError: true,
        isRateLimited: false,
      };
    }

    const status = error.response.status;
    const isRateLimited = status === 429;
    const data = error.response.data;
    const fieldErrors: Record<string, string[]> = {};
    let message = '';

    if (typeof data === 'string' && data.trim().length > 0) {
      if (data.trim().startsWith('<')) {
        message = `Server returned HTTP ${status}. Check backend logs for details.`;
      } else {
        message = data;
      }
    } else if (data && typeof data === 'object') {
      const record = data as Record<string, unknown>;

      if (typeof record.detail === 'string') {
        message = record.detail;
      } else if (Array.isArray(record.detail)) {
        message = record.detail.map(String).join(' ');
      }

      if (Array.isArray(record.non_field_errors)) {
        const nfe = record.non_field_errors.map(String).join(' ');
        message = message ? `${message} ${nfe}` : nfe;
      }

      Object.entries(record).forEach(([key, value]) => {
        if (key === 'detail' || key === 'non_field_errors') return;
        if (Array.isArray(value)) {
          fieldErrors[key] = value.map(String);
        } else if (typeof value === 'string') {
          fieldErrors[key] = [value];
        }
      });

      if (!message) {
        const firstFieldMsg = Object.values(fieldErrors)[0]?.[0];
        if (firstFieldMsg) {
          message = firstFieldMsg;
        } else if (isRateLimited) {
          message =
            'Too many requests. Please wait for the cooldown period before trying again.';
        } else {
          message = `Request failed with status ${status}. Please review your input and try again.`;
        }
      }
    } else if (isRateLimited) {
      message =
        'Too many requests. Please wait for the cooldown period before trying again.';
    } else {
      message = `Request failed with status ${status}.`;
    }

    return {
      message,
      fieldErrors,
      status,
      isNetworkError: false,
      isRateLimited,
    };
  }

  return {
    message:
      error instanceof Error
        ? error.message
        : 'An unexpected error occurred while communicating with the server.',
    fieldErrors: {},
    status: null,
    isNetworkError: false,
    isRateLimited: false,
  };
}
