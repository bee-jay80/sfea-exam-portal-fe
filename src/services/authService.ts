import { api } from './api';
import {
  AuthSuccessResponse,
  DetailResponse,
  ForgotPasswordPayload,
  LoginPayload,
  PaginatedResponse,
  RefreshTokenResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
  User,
  VerifyOtpPayload,
} from '../types/auth';

export const authService = {
  async register(payload: RegisterPayload): Promise<RegisterResponse> {
    const response = await api.post<RegisterResponse>('/auth/register/', payload);
    return response.data;
  },

  async verifyOtp(payload: VerifyOtpPayload): Promise<AuthSuccessResponse> {
    const response = await api.post<AuthSuccessResponse>(
      '/auth/verify-otp/',
      payload
    );
    return response.data;
  },

  async resendOtp(): Promise<DetailResponse> {
    const response = await api.post<DetailResponse>('/auth/resend-otp/');
    return response.data;
  },

  async login(payload: LoginPayload): Promise<AuthSuccessResponse> {
    const response = await api.post<AuthSuccessResponse>('/auth/login/', payload);
    return response.data;
  },

  async refreshToken(): Promise<RefreshTokenResponse> {
    const response = await api.post<RefreshTokenResponse>('/auth/token/refresh/');
    return response.data;
  },

  async forgotPassword(payload: ForgotPasswordPayload): Promise<DetailResponse> {
    const response = await api.post<DetailResponse>(
      '/auth/password/forgot/',
      payload
    );
    return response.data;
  },

  async resendPasswordResetOtp(): Promise<DetailResponse> {
    const response = await api.post<DetailResponse>(
      '/auth/password/resend-otp/'
    );
    return response.data;
  },

  async verifyPasswordResetOtp(
    payload: VerifyOtpPayload
  ): Promise<DetailResponse> {
    const response = await api.post<DetailResponse>(
      '/auth/password/verify-otp/',
      payload
    );
    return response.data;
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<DetailResponse> {
    const response = await api.post<DetailResponse>(
      '/auth/password/reset/',
      payload
    );
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await api.get<User>('/auth/me/');
    return response.data;
  },

  async listUsers(page = 1): Promise<PaginatedResponse<User>> {
    const url = page > 1 ? `/auth/users/?page=${page}` : '/auth/users/';
    const response = await api.get<PaginatedResponse<User>>(url);
    return response.data;
  },
};
