import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { CategoryChips } from "../components/CategoryChips";
import { DishGrid, DishGridSkeleton } from "../components/DishGrid";
import { SearchBox } from "../components/SearchBox";
import { Section } from "../components/Section";
import { api } from "../lib/api";
import type { CartItem, Category, Dish } from "../types";

type MenuPageProps = {
  categories: Category[];
  cart: CartItem[];
  onAdd: (dish: Dish) => void;
  onChangeQty: (dishId: number, delta: number) => void;
};

export function MenuPage({ categories, cart, onAdd, onChangeQty }: MenuPageProps) {
  // The filters live in the address: /menu?category=drinks&q=caf
  // Such a link can be shared and bookmarked, F5 keeps it, and the Back button works.
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "all";
  const query = params.get("q") ?? "";

  const [dishes, setDishes] = useState<Dish[] | null>(null);
  const [failed, setFailed] = useState(false);

  // L31's effect, now fed by the address: a new category in the address sends a new request.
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

  // Write both filters back into the address. Empty ones are left out: /menu, not /menu?q=
  function setFilters(next: { category: string; q: string }, replace = false) {
    const fresh: Record<string, string> = {};
    if (next.category !== "all") fresh.category = next.category;
    if (next.q) fresh.q = next.q;
    setParams(fresh, { replace });
  }

  // The search box still filters in memory, the answer we already have.
  const visible = (dishes ?? []).filter((dish) =>
    dish.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Section eyebrow="All dishes" title="The menu">
      <div className="toolbar">
        <CategoryChips
          categories={categories}
          selected={category}
          onSelect={(slug) => setFilters({ category: slug, q: query })}
        />
        <SearchBox
          value={query}
          // replace: typing a word doesn't add one Back entry per letter
          onChange={(text) => setFilters({ category, q: text }, true)}
        />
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
