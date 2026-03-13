import { apiClient } from './axios';
import type {
  AuthResponse,
  TokenResponse,
  RegisterRequest,
  LoginRequest,
  ChangePasswordRequest,
  VerifyEmailRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  GoogleLoginRequest,
  FacebookLoginRequest,
  SendVerificationResponse,
  VerifyEmailResponse,
  ForgotPasswordResponse,
  ResetPasswordResponse,
} from '@/types/auth.types';

// 1.1 POST /auth/register
export const register = (data: RegisterRequest) =>
  apiClient.post<{ data: AuthResponse }>('/auth/register', data).then(r => r.data.data);

// 1.2 POST /auth/login
export const login = (data: LoginRequest) =>
  apiClient.post<{ data: AuthResponse }>('/auth/login', data).then(r => r.data.data);

// 1.4 POST /auth/refresh
export const refreshToken = (refreshToken: string) =>
  apiClient.post<{ data: TokenResponse }>('/auth/refresh', { refreshToken }).then(r => r.data.data);

// 1.5 PUT /auth/password (change password while logged in)
export const changePassword = (data: ChangePasswordRequest) =>
  apiClient.put<{ data: TokenResponse }>('/auth/password', data).then(r => r.data.data);

// 1.6 POST /auth/send-verification
export const sendVerification = () =>
  apiClient.post<{ data: SendVerificationResponse }>('/auth/send-verification').then(r => r.data.data);

// 1.7 POST /auth/verify-email
export const verifyEmail = (data: VerifyEmailRequest) =>
  apiClient.post<{ data: VerifyEmailResponse }>('/auth/verify-email', data).then(r => r.data.data);

// 1.8 POST /auth/forgot-password
export const forgotPassword = (data: ForgotPasswordRequest) =>
  apiClient.post<{ data: ForgotPasswordResponse }>('/auth/forgot-password', data).then(r => r.data.data);

// 1.9 POST /auth/reset-password
export const resetPassword = (data: ResetPasswordRequest) =>
  apiClient.post<{ data: ResetPasswordResponse }>('/auth/reset-password', data).then(r => r.data.data);

// 1.10 POST /auth/google-login
export const googleLogin = (data: GoogleLoginRequest) =>
  apiClient.post<{ data: AuthResponse }>('/auth/google-login', data).then(r => r.data.data);

// 1.11 POST /auth/facebook-login
export const facebookLogin = (data: FacebookLoginRequest) =>
  apiClient.post<{ data: AuthResponse }>('/auth/facebook-login', data).then(r => r.data.data);
