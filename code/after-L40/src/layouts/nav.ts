import {
  LayoutDashboard,
  ReceiptText,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  sprint: 1 | 2; // which sprint builds the page (BACKLOG.md)
};

// The menu of the back office, in one list: the sidebar, the mobile menu and the page
// title in the header all read it. A new page is one new line here.
export const NAV: NavItem[] = [
  { to: "/", label: "Overview", icon: LayoutDashboard, sprint: 1 },
  { to: "/dishes", label: "Dishes", icon: UtensilsCrossed, sprint: 1 },
  { to: "/orders", label: "Orders", icon: ReceiptText, sprint: 2 },
];

// "/dishes" → the Dishes item; "/" → Overview
export function navItemFor(pathname: string) {
  return NAV.find((item) => item.to === pathname) ?? null;
}
