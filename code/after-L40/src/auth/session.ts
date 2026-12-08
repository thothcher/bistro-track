import { ApiError, request } from "../lib/api";
import type { AuthResponse, Role, UserProfile } from "../types";
import { useAuthStore } from "./authStore";

const ROLES: Role[] = ["admin", "waiter", "kitchen", "student"];

// The API sends "Admin", "Waiter"… Anything unknown counts as the weakest role.
export function toRole(value: string | null): Role {
  const role = (value ?? "").toLowerCase();
  return ROLES.find((r) => r === role) ?? "student";
}

// 1. POST the e-mail and password → two tokens. 2. Ask "who am I?" with the new token.
// 3. Keep both. The role decides which doors the app SHOWS; the API decides what it SERVES.
export async function signIn(email: string, password: string) {
  const auth = await request<AuthResponse>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const me = await request<UserProfile>("/api/v1/auth/me", {}, auth.accessToken);
  useAuthStore.getState().login({
    token: auth.accessToken,
    refreshToken: auth.refreshToken,
    user: {
      email: me.email ?? email,
      displayName: me.displayName,
      role: toRole(me.role),
    },
  });
}

// Signing out also tells the server to forget the refresh token. If that call fails
// (no network, the token already gone), the person is still signed out here.
export async function signOut() {
  const session = useAuthStore.getState().session;
  useAuthStore.getState().logout();
  if (!session) return;
  await request(
    "/api/v1/auth/logout",
    { method: "POST", body: JSON.stringify({ refreshToken: session.refreshToken }) },
    session.token,
  ).catch(() => undefined);
}

// The access token lives 2 minutes. A back office is open all day, so when the API says
// "expired" we trade the refresh token for a new pair, quietly, and try once more.
//
// The trap: refresh tokens ROTATE. Each one works once; the API treats a second use of an
// old one as theft and cancels the whole chain (Swagger: "reusing a rotated token revokes
// the whole chain (401)"). The overview asks for two things at once, both get "expired",
// and two refreshes with the same token would sign the manager out. So: one refresh at a
// time. Whoever comes second waits for the refresh that is already on its way.
let refreshing: Promise<string> | null = null;

export function refreshSession(): Promise<string> {
  refreshing ??= exchange().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

async function exchange(): Promise<string> {
  const session = useAuthStore.getState().session;
  if (!session) throw new ApiError(401, "Please sign in.");
  try {
    const fresh = await request<AuthResponse>("/api/v1/auth/refresh", {
      method: "POST",
      body: JSON.stringify({ refreshToken: session.refreshToken }),
    });
    useAuthStore.getState().setTokens(fresh.accessToken, fresh.refreshToken);
    return fresh.accessToken;
  } catch (error) {
    // The chain is over (too old, revoked, reused): back to the login page.
    // RequireAuth sees session === null and sends the person to /login.
    useAuthStore.getState().logout();
    throw error;
  }
}

// request() with the session's token, and one quiet retry after a refresh.
// Everything behind a role (the dashboard, and in sprint 2 the dish editor) goes through here.
export async function authApi<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = useAuthStore.getState().session?.token;
  try {
    return await request<T>(path, init, token);
  } catch (error) {
    if (!(error instanceof ApiError && error.expired)) throw error;
    const fresh = await refreshSession();
    return request<T>(path, init, fresh);
  }
}
