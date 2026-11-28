import { api } from './api';
import {
  AuthSuccessResponse,
  LoginPayload,
  PaginatedResponse,
  RefreshTokenResponse,
  RegisterPayload,
  RegisterResponse,
  User,
  VerifyOtpPayload,
} from '../types/auth';

export const authService = {
  async register(payload: RegisterPayload): Promise<RegisterResponse> {
    const response = await api.post<RegisterResponse>('/auth/register/', payload);
    return response.data;
  },

  async verifyOtp(payload: VerifyOtpPayload): Promise<AuthSuccessResponse> {
    const response = await api.post<AuthSuccessResponse>('/auth/verify-otp/', payload);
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
