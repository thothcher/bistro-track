import { useApi } from "../hooks/useApi";
import type { Dish } from "../types";
import { DishGrid, DishGridSkeleton } from "./DishGrid";
import { Section } from "./Section";

const favouriteIds = [5, 15, 21];

export function Favourites() {
  const { data, error, loading } = useApi<Dish[]>("/api/v1/enterprise/dishes");
  const favourites = (data ?? []).filter((dish) => favouriteIds.includes(dish.id));

  return (
    <Section id="favourites" eyebrow="From the kitchen" title="Today's favourites">
      {loading && <DishGridSkeleton count={3} />}
      {error && <p className="error">We couldn't load the menu — please try again.</p>}
      {data && (
        <DishGrid dishes={favourites} />
      )}
    </Section>
  );
}
