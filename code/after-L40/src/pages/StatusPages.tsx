import { Link } from "react-router";
import { useAuthStore } from "../auth/authStore";
import { signOut } from "../auth/session";
import { Button } from "@/components/ui/button";

// Signed in, but not a manager. The guard sent them here; the API would answer 403 anyway.
export function ForbiddenPage() {
  const user = useAuthStore((s) => s.session?.user);
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <section className="card grid max-w-md gap-3 text-center">
        <p className="label">403 · Managers only</p>
        <h1 className="page-title">This back office is for managers</h1>
        <p className="text-sm text-muted-foreground">
          {user
            ? `You are signed in as ${user.email} (${user.role}).`
            : "You are not signed in."}{" "}
          Sign in with a manager's account.
        </p>
        <Button className="mx-auto" onClick={() => void signOut()}>
          Sign in as someone else
        </Button>
      </section>
    </main>
  );
}

export function NotFoundPage() {
  return (
    <section className="card grid gap-3 text-center">
      <p className="label">404</p>
      <h1 className="page-title">No page at this address</h1>
      <Link
        to="/"
        className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        Back to the overview
      </Link>
    </section>
  );
}

// A page that is in the menu but not in this sprint: the backlog says when it comes.
export function SoonPage({ title, sprint }: { title: string; sprint: number }) {
  return (
    <section className="card grid gap-2">
      <h1 className="page-title">{title}</h1>
      <p className="text-sm text-muted-foreground">
        Planned for sprint {sprint}. See BACKLOG.md for the stories and who picked them.
      </p>
    </section>
  );
}
