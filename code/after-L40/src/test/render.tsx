import { QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router";
import { useAuthStore } from "@/auth/authStore";
import { createQueryClient } from "@/lib/queryClient";
import { fakeAuth, PEOPLE } from "./handlers";
import { LocationDisplay } from "./LocationDisplay";

// Renders like main.tsx does: a fresh cache (no retries, so a failure fails now) and a router.
export function renderApp(ui: ReactElement, route = "/") {
  const queryClient = createQueryClient({ retry: false });
  return {
    queryClient,
    ...render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={[route]}>
          {ui}
          <LocationDisplay />
        </MemoryRouter>
      </QueryClientProvider>,
    ),
  };
}

// Starts a test already signed in, with real tokens from the fake server
export function signInAs(who: keyof typeof PEOPLE) {
  const person = PEOPLE[who];
  const pair = fakeAuth.issue(person);
  useAuthStore.getState().login({
    token: pair.accessToken,
    refreshToken: pair.refreshToken,
    user: {
      email: person.email,
      displayName: person.name,
      role: person.role.toLowerCase() as "admin" | "waiter",
    },
  });
  return pair;
}
