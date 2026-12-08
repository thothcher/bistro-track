import { useQuery } from "@tanstack/react-query";
import { DishesTable } from "../dishes/DishesTable";
import { categoriesQuery, dishesQuery } from "../queries/admin";
import { Button } from "@/components/ui/button";

// The page fetches; the table only shows. The same split as every page since L31.
export default function DishesPage() {
  const dishes = useQuery(dishesQuery);
  const categories = useQuery(categoriesQuery);

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="page-title">Dishes</h1>
        <p className="page-lead">
          Every dish of the menu. Sort, filter, select, export. Editing comes in sprint 2.
        </p>
      </div>
      {dishes.isPending ? (
        <p className="text-sm text-muted-foreground">Loading the dishes…</p>
      ) : dishes.error ? (
        <div className="card grid gap-3" role="alert">
          <p>The dishes did not load: {dishes.error.message}</p>
          <Button
            variant="outline"
            className="w-fit"
            onClick={() => void dishes.refetch()}
          >
            Try again
          </Button>
        </div>
      ) : (
        <DishesTable dishes={dishes.data} categories={categories.data ?? NO_CATEGORIES} />
      )}
    </div>
  );
}

// one empty list for "not loaded yet", not a new [] on every render
const NO_CATEGORIES: never[] = [];
