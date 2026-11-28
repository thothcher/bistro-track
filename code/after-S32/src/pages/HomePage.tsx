import { DishGrid, DishGridSkeleton } from "../components/DishGrid";
import { Hero } from "../components/Hero";
import { Section } from "../components/Section";
import type { CartItem, Dish } from "../types";

const favouriteIds = [5, 15, 21];

type HomePageProps = {
  dishes: Dish[] | null;
  failed: boolean;
  cart: CartItem[];
  onAdd: (dish: Dish) => void;
  onChangeQty: (dishId: number, delta: number) => void;
};

export function HomePage({ dishes, failed, cart, onAdd, onChangeQty }: HomePageProps) {
  // Derived: calculated on every render, never stored.
  const favourites = (dishes ?? []).filter((dish) => favouriteIds.includes(dish.id));

  return (
    <>
      <Hero />
      <Section eyebrow="From the kitchen" title="Today's favourites">
        {failed && <p className="error">We couldn't load the menu — please try again.</p>}
        {!failed && dishes === null && <DishGridSkeleton count={3} />}
        {dishes && (
          <DishGrid
            dishes={favourites}
            cart={cart}
            onAdd={onAdd}
            onChangeQty={onChangeQty}
          />
        )}
      </Section>
    </>
  );
}
