import { ChefHat } from "lucide-react";
import { NavLink } from "react-router";
import { NAV } from "./nav";

type SidebarProps = {
  onNavigate?: () => void; // the mobile sheet closes itself after a click
};

// The dark column on the left. NavLink marks the current page with aria-current="page":
// the CSS paints it (.nav-link[aria-current="page"]) and a screen reader says "current page".
export function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <div className="flex h-full flex-col gap-6 bg-sidebar px-3 py-5">
      <div className="flex items-center gap-2 px-3 text-white">
        <span className="grid size-8 place-items-center rounded-md bg-primary">
          <ChefHat className="size-4" aria-hidden />
        </span>
        <span className="text-sm leading-tight font-bold">
          Le Bistro
          <span className="block text-xs font-medium text-sidebar-foreground">
            Back office
          </span>
        </span>
      </div>

      <nav aria-label="Back office">
        <ul className="grid gap-1">
          {NAV.map(({ to, label, icon: Icon, sprint }) => (
            <li key={to}>
              <NavLink to={to} end className="nav-link" onClick={onNavigate}>
                <Icon className="size-4" aria-hidden />
                {label}
                {sprint === 2 && (
                  <span className="badge ml-auto bg-sidebar-accent text-sidebar-foreground">
                    Sprint 2
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
