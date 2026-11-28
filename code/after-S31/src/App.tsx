import { useEffect, useState } from "react";
import { DishGrid, DishGridSkeleton } from "./components/DishGrid";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MenuSection } from "./components/MenuSection";
import { Section } from "./components/Section";
import { api } from "./lib/api";
import type { CartItem, Category, Dish } from "./types";

const favouriteIds = [5, 15, 21];

export default function App() {
  // The cart lives here: App is the closest common parent of the Header and every DishCard.
  const [cart, setCart] = useState<CartItem[]>([]);
  // The menu from the kitchen. null means "no answer yet".
  const [dishes, setDishes] = useState<Dish[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [failed, setFailed] = useState(false);

  // After the first render: ask the kitchen for the whole menu, once (the favourites need it).
  useEffect(() => {
    api<Dish[]>("/api/v1/enterprise/dishes").then(setDishes).catch(() => setFailed(true));
  }, []);

  // The category chips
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

  // Derived, like in L28: calculated on every render, never stored.
  const favourites = (dishes ?? []).filter((dish) => favouriteIds.includes(dish.id));

  return (
    <>
      <Header cart={cart} onChangeQty={changeQty} onRemove={removeFromCart} />
      <main>
        <Hero />
        <Section id="favourites" eyebrow="From the kitchen" title="Today's favourites">
          {failed && <p className="error">We couldn't load the menu — please try again.</p>}
          {!failed && dishes === null && <DishGridSkeleton count={3} />}
          {dishes && (
            <DishGrid
              dishes={favourites}
              cart={cart}
              onAdd={addToCart}
              onChangeQty={changeQty}
            />
          )}
        </Section>
        <MenuSection
          categories={categories}
          cart={cart}
          onAdd={addToCart}
          onChangeQty={changeQty}
        />
      </main>
      <Footer />
    </>
  );
}
