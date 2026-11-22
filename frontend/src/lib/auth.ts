export interface AuthUser {
  id: number;
  name: string;
  age: number;
  email: string;
  number: string | null;
  is_verified: boolean;
  two_factor_enabled: boolean;
}

export interface AuthResponse {
  message?: string;
  requires_2fa?: boolean;
  requires_confirmation?: boolean;
  email?: string;
  user?: AuthUser;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Invalid email or password.");
  }
  return data;
}

export async function verifyTwoFactorLogin(
  code: string
): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/api/auth/login/verify-2fa`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ code }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Invalid verification code.");
  }
  return data;
}

export async function resendTwoFactorCode(): Promise<{ message?: string }> {
  const res = await fetch(`${API_URL}/api/auth/login/resend-2fa`, {
    method: "POST",
    credentials: "include",
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Could not resend code.");
  }
  return data;
}

export async function toggleTwoFactor(
  enabled?: boolean
): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/api/auth/2fa/toggle`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(enabled === undefined ? {} : { enabled }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Could not update two-factor authentication.");
  }
  return data;
}

export async function confirmEnableTwoFactor(
  code: string
): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/api/auth/2fa/confirm-enable`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ code }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Invalid confirmation code.");
  }
  return data;
}

export async function confirmDisableTwoFactor(
  code: string
): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/api/auth/2fa/confirm-disable`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ code }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Invalid confirmation code.");
  }
  return data;
}

export async function signupUser(payload: {
  name: string;
  email: string;
  age: number;
  number?: string;
  password: string;
  repeat_password: string;
}): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Could not create account.");
  }
  return data;
}

export async function sendVerificationEmail(
  email?: string
): Promise<{ message?: string }> {
  const res = await fetch(`${API_URL}/api/auth/resend-verification`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(email ? { email } : {}),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Could not send verification email.");
  }
  return data;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const res = await fetch(`${API_URL}/api/auth/me`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    return null;
  }

  const data: AuthResponse = await res.json();
  return data.user ?? null;
}

export async function logoutUser(): Promise<void> {
  await fetch(`${API_URL}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
}