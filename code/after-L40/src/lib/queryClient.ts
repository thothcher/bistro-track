import { QueryClient, type DefaultOptions } from "@tanstack/react-query";
import { useAuthStore } from "../auth/authStore";
import { ApiError } from "./api";

// A function that builds the cache, so a test can build its own with the app's rules.
export function createQueryClient(queryOverrides: DefaultOptions["queries"] = {}) {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        // a back office wants fresh numbers, but not a request on every click: 30 seconds
        staleTime: 30_000,
        // Retry a network hiccup or a 5xx, never a 4xx: a 403 will not fix itself
        retry: (failureCount, error) =>
          !(error instanceof ApiError && error.status >= 400 && error.status < 500) &&
          failureCount < 2,
        ...queryOverrides,
      },
    },
  });

  // The numbers of one manager must not be shown to the next person at this computer:
  // when the session ends, the cache is emptied. subscribe() works outside React.
  useAuthStore.subscribe((state, previous) => {
    if (previous.session && !state.session) client.clear();
  });

  return client;
}

// The cache of everything we fetched. One for the whole app (see main.tsx).
export const queryClient = createQueryClient();
