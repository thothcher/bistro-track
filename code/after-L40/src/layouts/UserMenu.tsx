import { LogOut } from "lucide-react";
import { useAuthStore } from "../auth/authStore";
import { signOut } from "../auth/session";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// "AA" for Ana Admin; the first letter of the e-mail when there is no name
function initials(name: string | null, email: string) {
  const words = (name ?? email).split(/[\s@.]+/).filter(Boolean);
  return words
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

export function UserMenu() {
  const user = useAuthStore((s) => s.session?.user);
  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex items-center gap-2 rounded-full p-1 pr-3 text-sm font-semibold hover:bg-accent"
        aria-label={`Account: ${user.displayName ?? user.email}`}
      >
        <span className="grid size-8 place-items-center rounded-full bg-primary text-xs text-white">
          {initials(user.displayName, user.email)}
        </span>
        <span className="hidden sm:inline">{user.displayName ?? user.email}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          {user.email}
          <span className="block text-xs font-normal text-muted-foreground capitalize">
            {user.role}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void signOut()}>
          <LogOut aria-hidden /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
