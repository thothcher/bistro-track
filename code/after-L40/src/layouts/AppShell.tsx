import { Menu } from "lucide-react";
import { Suspense, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { PageBoundary } from "../components/PageBoundary";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItemFor } from "./nav";
import { Sidebar } from "./Sidebar";
import { UserMenu } from "./UserMenu";

// The frame of every page: sidebar on the left, header on top, the page in the middle.
// It is a layout route (App.tsx): clicking in the sidebar swaps only <Outlet />.
// The frame stays mounted, so the open menu, the scroll of the sidebar and the session stay too.
export function AppShell() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const title = navItemFor(pathname)?.label ?? "Back office";

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[16rem_1fr]">
      {/* wide screens: the sidebar is always there */}
      <aside className="sticky top-0 hidden h-dvh md:block">
        <Sidebar />
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b bg-card/90 px-4 backdrop-blur md:px-8">
          {/* narrow screens: the same sidebar, in a sheet */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open the menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 border-0 p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Sidebar onNavigate={() => setMenuOpen(false)} />
            </SheetContent>
          </Sheet>

          <p className="text-sm font-semibold text-muted-foreground">
            Back office <span aria-hidden>/</span>{" "}
            <span className="text-foreground">{title}</span>
          </p>
          <div className="ml-auto">
            <UserMenu />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 md:p-8">
          <PageBoundary>
            <Suspense
              fallback={<p className="text-sm text-muted-foreground">Loading…</p>}
            >
              <Outlet />
            </Suspense>
          </PageBoundary>
        </main>
      </div>
    </div>
  );
}
