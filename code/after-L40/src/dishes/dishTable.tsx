import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_equalsString,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_text,
  tableFeatures,
  type HeaderContext,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { formatPrice } from "../lib/format";
import type { Dish } from "../types";
import { Checkbox } from "./Checkbox";
import { DishThumb } from "./DishThumb";

// TanStack Table 9 ships no features by default: the table can only do what we register here.
// Each feature brings its state and its methods; each "row model" is a step of the pipeline:
//   all rows → filtered → sorted → this page.
// Order matters: a feature comes before the row model that needs it.
// Module scope on purpose: a new object on every render would rebuild the table every render.
export const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
    equalsString: filterFn_equalsString,
  },
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { text: sortFn_text },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
});

const col = createColumnHelper<typeof features, Dish>();

// A header that sorts: a real <button>, and aria-sort on the <th> (DishesTable.tsx).
// A plain function, not a component: it is called again every time the table draws.
function sortHeader(label: string, align: "left" | "right" = "left") {
  return <TValue,>({ column }: HeaderContext<typeof features, Dish, TValue>) => {
    const sorted = column.getIsSorted();
    const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown;
    return (
      <button
        type="button"
        className={`th-button ${align === "right" ? "ml-auto" : ""}`}
        onClick={column.getToggleSortingHandler()}
      >
        {label}
        <Icon className="size-3.5 text-muted-foreground" aria-hidden />
      </button>
    );
  };
}

// The columns: what each one READS from a dish (accessor), how it LOOKS (cell),
// and what it can DO (sort, filter). The data stays the API's; the table only describes it.
export const columns = col.columns([
  col.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all dishes on this page"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select ${row.original.name}`}
        checked={row.getIsSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
  }),
  col.accessor("name", {
    header: sortHeader("Dish"),
    sortFn: "text",
    cell: ({ row }) => (
      <span className="flex items-center gap-3">
        <DishThumb path={row.original.imageUrl} />
        <span className="font-semibold">{row.original.name}</span>
      </span>
    ),
  }),
  col.accessor("categorySlug", {
    id: "category",
    header: sortHeader("Category"),
    filterFn: "equalsString",
    cell: ({ row }) => row.original.categoryName,
  }),
  col.accessor("price", {
    header: sortHeader("Price", "right"),
    cell: ({ getValue }) => (
      <span className="block text-right tabular-nums">{formatPrice(getValue())}</span>
    ),
  }),
  // "on" / "off", not true / false: the <select> of the toolbar can only give strings
  col.accessor((dish) => (dish.isAvailable ? "on" : "off"), {
    id: "status",
    header: "Status",
    filterFn: "equalsString",
    enableSorting: false,
    cell: ({ getValue }) =>
      getValue() === "on" ? (
        <span className="badge bg-good/10 text-good">On the menu</span>
      ) : (
        <span className="badge bg-warn/10 text-warn">Hidden</span>
      ),
  }),
]);
