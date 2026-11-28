import { Outlet } from "react-router";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import type { CartItem } from "../types";

type SiteLayoutProps = {
  cart: CartItem[];
  onChangeQty: (dishId: number, delta: number) => void;
  onRemove: (dishId: number) => void;
};

// The frame every page shares. <Outlet /> is the hole where the current page goes.
export function SiteLayout({ cart, onChangeQty, onRemove }: SiteLayoutProps) {
  return (
    <>
      <Header cart={cart} onChangeQty={onChangeQty} onRemove={onRemove} />
      <main className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
