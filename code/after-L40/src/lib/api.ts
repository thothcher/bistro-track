export class ApiError extends Error {
  status: number;
  expired: boolean; // 401 + X-Token-Expired: the token was fine, it is just too old

  constructor(status: number, message: string, expired = false) {
    super(message);
    this.status = status;
    this.expired = expired;
  }
}

// One request to the API. The path is relative (/api/...): Vite (dev) and vercel.json
// (production) forward it, so the browser never makes a cross-origin call.
// This function knows nothing about sessions: authApi() in auth/session.ts adds the token.
export async function request<T>(
  path: string,
  init: RequestInit = {},
  token?: string,
): Promise<T> {
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body) headers.set("Content-Type", "application/json");

  const res = await fetch(path, { ...init, headers });

  if (!res.ok) {
    const expired = res.status === 401 && res.headers.get("X-Token-Expired") === "true";
    throw new ApiError(res.status, messageFor(res.status), expired);
  }
  // 204 No Content (logout) has no body to read
  return (res.status === 204 ? undefined : await res.json()) as T;
}

function messageFor(status: number) {
  if (status === 401) return "Wrong e-mail or password, or the session has ended.";
  if (status === 403) return "Your role is not allowed to see this.";
  if (status === 404) return "Not found.";
  if (status === 429) return "Too many requests. Wait a minute.";
  return `Request failed (HTTP ${status})`;
}
