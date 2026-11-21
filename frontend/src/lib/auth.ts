export interface AuthUser {
  id: number;
  name: string;
  age: number;
  email: string;
  number: string | null;
  is_verified: boolean;
}

export interface AuthResponse {
  message?: string;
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