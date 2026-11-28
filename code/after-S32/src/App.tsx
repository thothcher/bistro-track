import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import { SiteLayout } from "./layouts/SiteLayout";
import { api } from "./lib/api";
import { AboutPage } from "./pages/AboutPage";
import { DishPage } from "./pages/DishPage";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { NotFoundPage } from "./pages/StatusPages";
import type { CartItem, Category, Dish } from "./types";

export default function App() {
  // The cart lives here: App is the closest common parent of the Header and every DishCard.
  const [cart, setCart] = useState<CartItem[]>([]);
  // The menu from the kitchen, loaded once for every page. null means "no answer yet".
  const [dishes, setDishes] = useState<Dish[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    api<Dish[]>("/api/v1/enterprise/dishes").then(setDishes).catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    api<Category[]>("/api/v1/enterprise/categories")
      .then(setCategories)
      .catch(() => setFailed(true));
  }, []);

  function addToCart(dish: Dish) {
    setCart((current) => [...current, { dish, qty: 1 }]);
  }

  function changeQty(dishId: number, delta: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.dish.id === dishId ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function removeFromCart(dishId: number) {
    setCart((current) => current.filter((item) => item.dish.id !== dishId));
  }

  return (
    <Routes>
      {/* A layout route: no path, only the frame. The page that matches appears in its <Outlet /> */}
      <Route
        element={
          <SiteLayout cart={cart} onChangeQty={changeQty} onRemove={removeFromCart} />
        }
      >
        <Route
          index
          element={
            <HomePage
              dishes={dishes}
              failed={failed}
              cart={cart}
              onAdd={addToCart}
              onChangeQty={changeQty}
            />
          }
        />
        <Route
          path="menu"
          element={
            <MenuPage
              categories={categories}
              cart={cart}
              onAdd={addToCart}
              onChangeQty={changeQty}
            />
          }
        />
        <Route
          path="menu/:id"
          element={
            <DishPage
              dishes={dishes}
              failed={failed}
              cart={cart}
              onAdd={addToCart}
              onChangeQty={changeQty}
            />
          }
        />
        <Route path="about" element={<AboutPage />} />

        {/* The old address still works. replace: Back never lands on it again */}
        <Route path="old-menu" element={<Navigate to="/menu" replace />} />

        {/* Every address that matched nothing above */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
