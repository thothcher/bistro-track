import { Link, useParams } from "react-router";
import { DishGrid } from "../components/DishGrid";
import { QuantityStepper } from "../components/QuantityStepper";
import { Section } from "../components/Section";
import { formatPrice } from "../lib/format";
import { IMAGE_BASE } from "../lib/images";
import type { CartItem, Dish } from "../types";
import { NotFoundPage } from "./StatusPages";

type DishPageProps = {
  dishes: Dish[] | null;
  failed: boolean;
  cart: CartItem[];
  onAdd: (dish: Dish) => void;
  onChangeQty: (dishId: number, delta: number) => void;
};

export function DishPage({ dishes, failed, cart, onAdd, onChangeQty }: DishPageProps) {
  const { id } = useParams(); // from the address /menu/5. Always a string: "5"

  // The API has no "one dish" endpoint (GET /dishes/5 answers 405).
  // App already loaded the whole menu, so the page finds its dish in that list: no new request.
  if (failed) return <p className="status">We couldn't load this dish.</p>;
  if (dishes === null) return <p className="status">Loading…</p>; // still loading, not "not found"

  const dish = dishes.find((d) => d.id === Number(id));
  if (!dish) return <NotFoundPage />;

  const qty = cart.find((item) => item.dish.id === dish.id)?.qty ?? 0;
  const pairWith = dish.categorySlug === "drinks" ? "desserts" : "drinks";
  const pairs = dishes.filter((d) => d.categorySlug === pairWith).slice(0, 3);

  return (
    <>
      <div className="dish">
        <Link to="/menu" className="back-link">
          ← Back to the menu
        </Link>
        <article className="dish__grid">
          <img src={IMAGE_BASE + dish.imageUrl} alt={dish.name} className="dish__img" />
          <div className="dish__info">
            <p className="eyebrow">{dish.categoryName}</p>
            <h1 className="dish__name">{dish.name}</h1>
            <p className="dish__desc">{dish.description}</p>
            <p className="dish__price">{formatPrice(dish.price)}</p>
            {qty === 0 ? (
              <button
                type="button"
                className="btn"
                disabled={!dish.isAvailable}
                onClick={() => onAdd(dish)}
              >
                Add to cart · {formatPrice(dish.price)}
              </button>
            ) : (
              <QuantityStepper
                qty={qty}
                onDecrease={() => onChangeQty(dish.id, -1)}
                onIncrease={() => onChangeQty(dish.id, 1)}
              />
            )}
          </div>
        </article>
      </div>
      <Section eyebrow="From the cellar and the pastry case" title="Goes well with">
        <DishGrid dishes={pairs} cart={cart} onAdd={onAdd} onChangeQty={onChangeQty} />
      </Section>
    </>
  );
}
