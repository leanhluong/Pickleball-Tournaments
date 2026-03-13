import { apiClient } from './axios';
import type { ApiResponse, AuthResponse, AuthTokens } from '@/types';

export const authApi = {
  login: (data: { email: string; password: string }) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/login', data),

  register: (data: {
    email: string;
    password: string;
    fullName: string;
    username: string;
  }) => apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data),

  refresh: (refreshToken: string) =>
    apiClient.post<ApiResponse<AuthTokens>>('/auth/refresh', { refreshToken }),

  logout: () => apiClient.post('/auth/logout'),

  verifyEmail: (data: { email: string; otp: string }) =>
    apiClient.post<ApiResponse<void>>('/auth/verify-email', data),

  resendVerification: (email: string) =>
    apiClient.post<ApiResponse<void>>('/auth/resend-verification', { email }),

  forgotPassword: (email: string) =>
    apiClient.post<ApiResponse<void>>('/auth/forgot-password', { email }),

  resetPassword: (data: {
    email: string;
    token: string;
    newPassword: string;
  }) => apiClient.post<ApiResponse<void>>('/auth/reset-password', data),

  loginGoogle: (idToken: string) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/google', { idToken }),

  loginFacebook: (accessToken: string) =>
    apiClient.post<ApiResponse<AuthResponse>>('/auth/facebook', { accessToken }),
};
