import { http, HttpResponse } from "msw";
import { CATEGORIES, DASHBOARD, DISHES } from "./fixtures";

// A fake Le Bistro API with the same rules as the real one (Swagger, 2026-12-06):
//   - access tokens can expire: 401 + X-Token-Expired: true
//   - refresh tokens ROTATE: each works once; using an old one again cancels the whole chain
//   - the dashboard is Admin only: 401 without a token, 403 for any other role
// Made-up people: the real seeded passwords stay out of the code.
export const PEOPLE = {
  manager: {
    email: "ana@bistro.test",
    password: "manager-pass-1",
    name: "Ana Manager",
    role: "Admin",
  },
  waiter: {
    email: "giorgi@bistro.test",
    password: "waiter-pass-1",
    name: "Giorgi Waiter",
    role: "Waiter",
  },
} as const;
type Person = (typeof PEOPLE)[keyof typeof PEOPLE];

// What the fake server remembers. Tests read it (how many refreshes?) and setup.ts resets it.
export const fakeAuth = {
  tokens: new Map<string, { person: Person; expired: boolean }>(),
  refreshTokens: new Map<string, Person>(), // the ones that still work
  usedRefreshTokens: new Set<string>(),
  refreshCalls: 0,
  next: 1,
  reset() {
    this.tokens.clear();
    this.refreshTokens.clear();
    this.usedRefreshTokens.clear();
    this.refreshCalls = 0;
    this.next = 1;
  },
  // hand out a new pair, like POST /auth/login and /auth/refresh do
  issue(person: Person) {
    const n = this.next++;
    this.tokens.set(`access-${n}`, { person, expired: false });
    this.refreshTokens.set(`refresh-${n}`, person);
    return { accessToken: `access-${n}`, refreshToken: `refresh-${n}`, expiresIn: 120 };
  },
  // pretend two minutes have passed
  expireAll() {
    for (const token of this.tokens.values()) token.expired = true;
  },
};

function who(request: Request) {
  const token = request.headers.get("Authorization")?.replace("Bearer ", "") ?? "";
  return fakeAuth.tokens.get(token) ?? null;
}

const unauthorized = (expired = false) =>
  HttpResponse.json(
    { status: 401, error: "Unauthorized" },
    { status: 401, headers: expired ? { "X-Token-Expired": "true" } : {} },
  );

export const handlers = [
  http.get("/api/v1/enterprise/dishes", () => HttpResponse.json(DISHES)),
  http.get("/api/v1/enterprise/categories", () => HttpResponse.json(CATEGORIES)),

  http.post("/api/v1/auth/login", async ({ request }) => {
    const { email, password } = (await request.json()) as {
      email: string;
      password: string;
    };
    const person = Object.values(PEOPLE).find(
      (p) => p.email === email && p.password === password,
    );
    return person ? HttpResponse.json(fakeAuth.issue(person)) : unauthorized();
  }),

  http.get("/api/v1/auth/me", ({ request }) => {
    const session = who(request);
    if (!session) return unauthorized();
    if (session.expired) return unauthorized(true);
    const { email, name, role } = session.person;
    return HttpResponse.json({ id: "u-" + role, email, displayName: name, role });
  }),

  http.post("/api/v1/auth/refresh", async ({ request }) => {
    fakeAuth.refreshCalls++;
    const { refreshToken } = (await request.json()) as { refreshToken: string };
    const person = fakeAuth.refreshTokens.get(refreshToken);
    if (!person) {
      // a token that was already used: the API treats it as stolen and ends every session of the chain
      if (fakeAuth.usedRefreshTokens.has(refreshToken)) fakeAuth.refreshTokens.clear();
      return unauthorized();
    }
    fakeAuth.refreshTokens.delete(refreshToken);
    fakeAuth.usedRefreshTokens.add(refreshToken);
    return HttpResponse.json(fakeAuth.issue(person));
  }),

  http.post("/api/v1/auth/logout", () => new HttpResponse(null, { status: 204 })),

  http.get("/api/v1/enterprise/admin/dashboard", ({ request }) => {
    const session = who(request);
    if (!session) return unauthorized();
    if (session.expired) return unauthorized(true);
    if (session.person.role !== "Admin") {
      return HttpResponse.json({ status: 403, error: "Forbidden" }, { status: 403 });
    }
    return HttpResponse.json(DASHBOARD);
  }),
];
