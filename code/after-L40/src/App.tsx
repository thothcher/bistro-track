import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import { AppShell } from "./layouts/AppShell";
import { OverviewPage } from "./pages/OverviewPage";
import { ForbiddenPage, NotFoundPage, SoonPage } from "./pages/StatusPages";
import { RequireAuth } from "./routes/RequireAuth";

// Downloaded when needed (L38): the table library only on the dishes page, and the form
// library (React Hook Form + Zod) only on the login page, which a signed-in manager never sees.
const DishesPage = lazy(() => import("./pages/DishesPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));

// The map of the back office, read from the outside in:
//   /login and /forbidden stand alone, outside the frame
//   everything else: first the guard (signed in? a manager?), then the frame, then the page
export default function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <Suspense>
            <LoginPage />
          </Suspense>
        }
      />
      <Route path="/forbidden" element={<ForbiddenPage />} />

      <Route element={<RequireAuth roles={["admin"]} />}>
        <Route element={<AppShell />}>
          <Route index element={<OverviewPage />} />
          <Route path="dishes" element={<DishesPage />} />
          <Route path="orders" element={<SoonPage title="Orders" sprint={2} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
