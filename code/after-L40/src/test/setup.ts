import "@testing-library/jest-dom/vitest";
import { cleanup, configure } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, vi } from "vitest";
import { useAuthStore } from "@/auth/authStore";
import { fakeAuth } from "./handlers";
import { server } from "./server";

// a busy laptop or a shared CI robot needs more than the default 1 second
configure({ asyncUtilTimeout: 5000 });

// "error": a request nobody planned for fails the test instead of reaching the internet (MSW 3)
beforeAll(() => server.listen({ onUnhandledFrame: "error" }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  fakeAuth.reset();
  vi.restoreAllMocks();
  useAuthStore.setState({ session: null });
  sessionStorage.clear();
  localStorage.clear();
});

afterAll(() => server.close());
