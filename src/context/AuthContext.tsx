import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  getAccessToken,
  registerSessionExpiredHandler,
  setAccessToken,
} from '../services/api';
import { authService } from '../services/authService';
import {
  DetailResponse,
  LoginPayload,
  RegisterPayload,
  RegisterResponse,
  User,
} from '../types/auth';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  sessionNotice: string | null;
  pendingVerificationEmail: string | null;
  clearSessionNotice: () => void;
  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<RegisterResponse>;
  verifyOtp: (otp: string) => Promise<User>;
  resendOtp: () => Promise<DetailResponse>;
  refreshProfile: () => Promise<User>;
  refreshSessionToken: () => Promise<string>;
  signOutLocal: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const PENDING_EMAIL_KEY = 'sfea_pending_verification_email';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState<
    string | null
  >(() => {
    try {
      return sessionStorage.getItem(PENDING_EMAIL_KEY);
    } catch {
      return null;
    }
  });

  const clearSessionNotice = useCallback(() => {
    setSessionNotice(null);
  }, []);

  const updatePendingEmail = useCallback((email: string | null) => {
    setPendingVerificationEmail(email);
    try {
      if (email) {
        sessionStorage.setItem(PENDING_EMAIL_KEY, email);
      } else {
        sessionStorage.removeItem(PENDING_EMAIL_KEY);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    registerSessionExpiredHandler(() => {
      setAccessToken(null);
      setUser(null);
      setSessionNotice('Your session expired. Please sign in again.');
    });
  }, []);

  // Session restoration on startup:
  // Never assume authentication locally; validate via /auth/token/refresh/ and /auth/me/.
  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        if (!getAccessToken()) {
          const refreshRes = await authService.refreshToken();
          setAccessToken(refreshRes.access);
        }
        const currentUser = await authService.getMe();
        if (isMounted) {
          setUser(currentUser);
        }
      } catch {
        setAccessToken(null);
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (payload: LoginPayload): Promise<User> => {
    setSessionNotice(null);
    const data = await authService.login(payload);
    setAccessToken(data.access);
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(
    async (payload: RegisterPayload): Promise<RegisterResponse> => {
      setSessionNotice(null);
      const data = await authService.register(payload);
      updatePendingEmail(payload.email);
      return data;
    },
    [updatePendingEmail]
  );

  const verifyOtp = useCallback(
    async (otp: string): Promise<User> => {
      setSessionNotice(null);
      const data = await authService.verifyOtp({ otp });
      setAccessToken(data.access);
      setUser(data.user);
      updatePendingEmail(null);
      return data.user;
    },
    [updatePendingEmail]
  );

  const resendOtp = useCallback(async (): Promise<DetailResponse> => {
    return authService.resendOtp();
  }, []);

  const refreshProfile = useCallback(async (): Promise<User> => {
    const currentUser = await authService.getMe();
    setUser(currentUser);
    return currentUser;
  }, []);

  const refreshSessionToken = useCallback(async (): Promise<string> => {
    const refreshRes = await authService.refreshToken();
    setAccessToken(refreshRes.access);
    return refreshRes.access;
  }, []);

  const signOutLocal = useCallback(() => {
    setAccessToken(null);
    setUser(null);
    setSessionNotice(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitializing,
      sessionNotice,
      pendingVerificationEmail,
      clearSessionNotice,
      login,
      register,
      verifyOtp,
      resendOtp,
      refreshProfile,
      refreshSessionToken,
      signOutLocal,
    }),
    [
      user,
      isInitializing,
      sessionNotice,
      pendingVerificationEmail,
      clearSessionNotice,
      login,
      register,
      verifyOtp,
      resendOtp,
      refreshProfile,
      refreshSessionToken,
      signOutLocal,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return ctx;
}
