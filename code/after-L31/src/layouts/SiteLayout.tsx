import { Outlet } from "react-router";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import type { Session } from "../types";

type SiteLayoutProps = {
  session: Session | null;
  onLogout: () => void;
};

// The frame every page shares. <Outlet /> is the hole where the current page goes.
export function SiteLayout({ session, onLogout }: SiteLayoutProps) {
  return (
    <>
      <Header session={session} onLogout={onLogout} />
      <main className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
