import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Session } from "../types";

type AuthState = {
  session: Session | null;
  login: (session: Session) => void;
  // after a refresh: new tokens, same person
  setTokens: (token: string, refreshToken: string) => void;
  logout: () => void;
};

// The same store as the shop's (L32), with the lesson of Security Day (L39) from day one:
// the session lives in sessionStorage, so it dies with the tab. Any script on the page could
// still read it: the defences stay a CSP, no raw HTML, and tokens that live 2 minutes.
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      login: (session) => set({ session }),
      setTokens: (token, refreshToken) =>
        set((s) => (s.session ? { session: { ...s.session, token, refreshToken } } : s)),
      logout: () => set({ session: null }),
    }),
    {
      name: "bistro-admin.session",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (s) => ({ session: s.session }),
    },
  ),
);
