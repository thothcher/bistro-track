import { useState } from "react";
import { Link, NavLink } from "react-router";
import type { CartItem } from "../types";
import { CartPanel } from "./CartPanel";

type HeaderProps = {
  cart: CartItem[];
  onChangeQty: (dishId: number, delta: number) => void;
  onRemove: (dishId: number) => void;
};

// NavLink tells us whether its route is the current page
function navClass({ isActive }: { isActive: boolean }) {
  return isActive ? "nav-link-on" : "nav-link";
}

export function Header({ cart, onChangeQty, onRemove }: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const count = cart.reduce((sum, item) => sum + item.qty, 0); // derived, never stored

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link to="/" className="logo">
          <span className="logo__name">Le Bistro</span>
          <span className="eyebrow">by IT Step</span>
        </Link>
        <nav className="nav">
          {/* end: "/" is active only on the home page, not on every address below it */}
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/menu" className={navClass}>
            Menu
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <button
            type="button"
            className="btn-outline"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            Your order · {count}
          </button>
          <button type="button" className="btn-outline">
            Log in
          </button>
        </nav>
      </div>
      {isCartOpen && (
        <CartPanel
          items={cart}
          onChangeQty={onChangeQty}
          onRemove={onRemove}
          onClose={() => setIsCartOpen(false)}
        />
      )}
    </header>
  );
}
