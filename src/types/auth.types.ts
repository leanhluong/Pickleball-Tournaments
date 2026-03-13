export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  skillLevel: number;
  emailVerified?: boolean;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  isNewUser?: boolean;
  user: AuthUser;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Request types
export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface VerifyEmailRequest {
  otp: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  otp: string;
  newPassword: string;
}

export interface GoogleLoginRequest {
  idToken: string;
}

export interface FacebookLoginRequest {
  accessToken: string;
}

export interface SendVerificationResponse {
  message: string;
  expiresInSeconds: number;
}

export interface VerifyEmailResponse {
  message: string;
  emailVerified: boolean;
}

export interface ForgotPasswordResponse {
  message: string;
  expiresInSeconds: number;
}

export interface ResetPasswordResponse {
  message: string;
}
