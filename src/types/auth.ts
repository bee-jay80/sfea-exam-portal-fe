export type UserRole = 'student' | 'teacher' | 'instructor' | 'admin';

export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  role: UserRole;
  is_active: boolean;
  is_staff: boolean;
  created_at: string;
  updated_at: string;
}

export interface RegisterPayload {
  email: string;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  role: UserRole;
  password: string;
}

export interface DetailResponse {
  detail: string;
}

export type RegisterResponse = DetailResponse;

export interface VerifyOtpPayload {
  otp: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthSuccessResponse {
  user: User;
  access: string;
}

export interface RefreshTokenResponse {
  access: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  new_password: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ParsedApiError {
  message: string;
  fieldErrors: Record<string, string[]>;
  status: number | null;
  isNetworkError: boolean;
  isRateLimited: boolean;
}
