export interface SignupRequest {
  invitationToken?: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
}

export interface ResendVerificationRequest {
  email: string;
  passwordHash: string;
}

export interface LoginRequest {
  email: string;
  passwordHash: string;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface AuthResponse<T = unknown> {
  message?: string;
  data?: T;
  access_token?: string;
}

export interface LoginPayload {
  access_token?: string;
}
