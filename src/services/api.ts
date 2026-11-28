import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios';
import { API_BASE_URL } from '../config/apiConfig';
import { ParsedApiError, RefreshTokenResponse } from '../types/auth';

// Access token lives strictly in memory per API security spec.
// Refresh token & otp_session are HTTP-only cookies managed by the browser.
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
  '/auth/token/refresh/',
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

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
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

export function parseApiError(error: unknown): ParsedApiError {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return {
        message: `Unable to reach the local backend server at ${API_BASE_URL}. Confirm that the Django server is running and CORS/credentials are enabled.`,
        fieldErrors: {},
        status: null,
        isNetworkError: true,
      };
    }

    const status = error.response.status;
    const data = error.response.data;
    const fieldErrors: Record<string, string[]> = {};
    let message = '';

    if (typeof data === 'string' && data.trim().length > 0) {
      // Avoid dumping full HTML Django debug pages into the UI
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
        message =
          firstFieldMsg ||
          `Request failed with status ${status}. Please review the form and try again.`;
      }
    } else {
      message = `Request failed with status ${status}.`;
    }

    return {
      message,
      fieldErrors,
      status,
      isNetworkError: false,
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
  };
}
