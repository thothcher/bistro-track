import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "../auth/authStore";
import type { Role } from "../types";

type RequireAuthProps = {
  roles?: Role[]; // leave out: any signed-in person may enter
};

// A sign on the door, not a lock (L32, L39). It decides which pages the app SHOWS.
// The API checks the token and the role again on every request: a waiter who edits
// sessionStorage gets past this component, and the dashboard endpoint answers 403.
export function RequireAuth({ roles }: RequireAuthProps) {
  const session = useAuthStore((s) => s.session);
  const location = useLocation();

  if (session === null) {
    // remember where they wanted to go: the login page sends them back there
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  }
  if (roles && !roles.includes(session.user.role)) {
    return <Navigate to="/forbidden" replace />;
  }
  return <Outlet />;
}
