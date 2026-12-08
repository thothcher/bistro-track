import type { ReactNode } from "react";
import { ErrorBoundary, type FallbackProps } from "react-error-boundary";
import { useLocation } from "react-router";
import { Button } from "@/components/ui/button";

function PageCrash({ resetErrorBoundary }: FallbackProps) {
  return (
    <section className="card grid gap-3 text-center" role="alert">
      <h1 className="page-title">This page stopped working</h1>
      <p className="text-sm text-muted-foreground">
        The rest of the back office is fine.
      </p>
      <Button className="mx-auto" onClick={resetErrorBoundary}>
        Try again
      </Button>
    </section>
  );
}

// From L38: a page that crashes takes only itself down; the sidebar and header stay.
// Going to another page clears the error.
export function PageBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary
      FallbackComponent={PageCrash}
      resetKeys={[pathname]}
      onError={(error, info) =>
        console.error("A page crashed:", error, info.componentStack)
      }
    >
      {children}
    </ErrorBoundary>
  );
}
