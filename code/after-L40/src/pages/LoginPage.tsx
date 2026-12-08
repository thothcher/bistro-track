import { zodResolver } from "@hookform/resolvers/zod";
import { ChefHat } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router";
import { useAuthStore } from "../auth/authStore";
import { signIn } from "../auth/session";
import { ApiError } from "../lib/api";
import { z } from "../schemas/zod";
import { Button } from "@/components/ui/button";

// The form only helps the person type it right (L33). The API decides if it IS right (L39).
const loginSchema = z.object({
  email: z.email("Enter an e-mail address"),
  password: z.string().min(1, "Enter the password"),
});
type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const session = useAuthStore((s) => s.session);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  // already signed in: no reason to see the form
  if (session) return <Navigate to={from} replace />;

  async function onSubmit(values: LoginValues) {
    setError(null);
    try {
      await signIn(values.email, values.password);
      navigate(from, { replace: true }); // back to the page they asked for
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 401
          ? "Wrong e-mail or password."
          : "No connection. Try again.",
      );
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="card grid w-full max-w-sm gap-4 p-8"
      >
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-md bg-primary text-white">
            <ChefHat className="size-5" aria-hidden />
          </span>
          <div>
            <h1 className="text-lg font-bold">Le Bistro · Back office</h1>
            <p className="text-xs text-muted-foreground">
              For managers. Sign in with your work account.
            </p>
          </div>
        </div>

        <label className="grid gap-1 text-sm font-semibold">
          E-mail
          <input
            type="email"
            autoComplete="username"
            className="field"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <span className="text-xs text-destructive">{errors.email.message}</span>
          )}
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          Password
          <input
            type="password"
            autoComplete="current-password"
            className="field"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          {errors.password && (
            <span className="text-xs text-destructive">{errors.password.message}</span>
          )}
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </main>
  );
}
