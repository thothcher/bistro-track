import { describe, expect, it } from "vitest";
import { fakeAuth, PEOPLE } from "@/test/handlers";
import { signInAs } from "@/test/render";
import type { Dashboard } from "@/types";
import { useAuthStore } from "./authStore";
import { authApi, signIn } from "./session";

const DASHBOARD = "/api/v1/enterprise/admin/dashboard";

describe("the session", () => {
  it("keeps both tokens and the role, in sessionStorage only", async () => {
    await signIn(PEOPLE.manager.email, PEOPLE.manager.password);

    const session = useAuthStore.getState().session;
    expect(session?.user).toEqual({
      email: "ana@bistro.test",
      displayName: "Ana Manager",
      role: "admin",
    });
    expect(session?.refreshToken).toMatch(/^refresh-/);
    expect(sessionStorage.getItem("bistro-admin.session")).toContain(session!.token);
    expect(localStorage.length).toBe(0);
  });

  it("trades an expired token for a new pair, quietly, and asks again", async () => {
    const first = signInAs("manager");
    fakeAuth.expireAll(); // two minutes later

    const data = await authApi<Dashboard>(DASHBOARD);

    expect(data.totalOrders).toBe(27);
    expect(fakeAuth.refreshCalls).toBe(1);
    const session = useAuthStore.getState().session!;
    expect(session.token).not.toBe(first.accessToken);
    expect(session.refreshToken).not.toBe(first.refreshToken); // rotated
  });

  it("refreshes ONCE when two requests find the token expired at the same time", async () => {
    signInAs("manager");
    fakeAuth.expireAll();

    // the overview and another widget ask together; both get "expired"
    const [a, b] = await Promise.all([
      authApi<Dashboard>(DASHBOARD),
      authApi<Dashboard>(DASHBOARD),
    ]);

    expect(a.totalOrders).toBe(27);
    expect(b.totalOrders).toBe(27);
    // two refreshes with the same refresh token would look like theft and end the session
    expect(fakeAuth.refreshCalls).toBe(1);
    expect(useAuthStore.getState().session).not.toBeNull();
  });

  it("signs out when the refresh token no longer works", async () => {
    signInAs("manager");
    fakeAuth.expireAll();
    fakeAuth.refreshTokens.clear(); // revoked on the server (logout elsewhere, reuse, too old)

    await expect(authApi(DASHBOARD)).rejects.toMatchObject({ status: 401 });
    expect(useAuthStore.getState().session).toBeNull();
  });

  it("does not refresh for a plain 403: the role is the problem, not the clock", async () => {
    signInAs("waiter");
    await expect(authApi(DASHBOARD)).rejects.toMatchObject({ status: 403 });
    expect(fakeAuth.refreshCalls).toBe(0);
    expect(useAuthStore.getState().session).not.toBeNull();
  });
});
