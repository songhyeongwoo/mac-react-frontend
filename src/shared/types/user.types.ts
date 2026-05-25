export type AuthProvider = 'email' | 'google' | 'kakao'

export interface User {
  id: string
  name: string
  email: string
  provider: AuthProvider
  plan: 'free' | 'pro' | 'team'
}

export interface LoginPayload {
  email: string
  password: string
}

export interface SignupPayload extends LoginPayload {
  name: string
}

// Future backend integration:
// POST /api/auth/login validates LoginPayload and returns User plus session data.
// POST /api/auth/signup creates a new account from SignupPayload.
