import { useEffect, useState } from "react";
import { api } from "../lib/api";
import type { CartItem, Category, Dish } from "../types";
import { CategoryChips } from "./CategoryChips";
import { DishGrid, DishGridSkeleton } from "./DishGrid";
import { SearchBox } from "./SearchBox";
import { Section } from "./Section";

type MenuSectionProps = {
  categories: Category[];
  cart: CartItem[];
  onAdd: (dish: Dish) => void;
  onChangeQty: (dishId: number, delta: number) => void;
};

export function MenuSection({ categories, cart, onAdd, onChangeQty }: MenuSectionProps) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [dishes, setDishes] = useState<Dish[] | null>(null);
  const [failed, setFailed] = useState(false);

  // The effect reads `category`, so `category` goes into the dependency array.
  // The menu grew: the server filters by category, our page only shows the answer.
  useEffect(() => {
    const controller = new AbortController();
    const path =
      category === "all"
        ? "/api/v1/enterprise/dishes"
        : `/api/v1/enterprise/dishes?category=${category}`;
    api<Dish[]>(path, { signal: controller.signal })
      .then(setDishes)
      .catch(() => {
        if (controller.signal.aborted) return; // we cancelled it ourselves
        setFailed(true);
      });
    return () => controller.abort(); // runs before the next effect
  }, [category]);

  // The search box still filters in memory, the answer we already have.
  const visible = (dishes ?? []).filter((dish) =>
    dish.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Section id="menu" eyebrow="All dishes" title="The menu">
      <div className="toolbar">
        <CategoryChips
          categories={categories}
          selected={category}
          onSelect={setCategory}
        />
        <SearchBox value={query} onChange={setQuery} />
      </div>
      {failed && <p className="error">We couldn't load the menu — please try again.</p>}
      {!failed && dishes === null && <DishGridSkeleton />}
      {dishes && visible.length === 0 && (
        <p className="note">Nothing on the menu matches “{query}”.</p>
      )}
      {dishes && visible.length > 0 && (
        <DishGrid dishes={visible} cart={cart} onAdd={onAdd} onChangeQty={onChangeQty} />
      )}
    </Section>
  );
}
