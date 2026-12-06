import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Session } from "../types";

type AuthState = {
  session: Session | null;
  login: (session: Session) => void;
  logout: () => void;
};

// Until L38 the session (with the token) sat in localStorage: it stayed on the computer for
// weeks, in every tab. Security Day (L39) moved it to sessionStorage: it dies with the tab.
// That makes a stolen token rarer, not impossible. Any script on the page (an XSS) can still
// read sessionStorage, so the real defences stay: no raw HTML, a CSP, short-lived tokens.
// The Next.js module moves the session into an httpOnly cookie, which no script can read.
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      login: (session) => set({ session }),
      logout: () => set({ session: null }),
    }),
    {
      name: "bistro.session",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (s) => ({ session: s.session }),
    },
  ),
);

// Guests who signed in before this version still have the old copy in localStorage. Remove it.
localStorage.removeItem("bistro.session");
