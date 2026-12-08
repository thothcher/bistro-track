import { useTable } from "@tanstack/react-table";
import { Download, X } from "lucide-react";
import { formatCount } from "../lib/format";
import type { Category, Dish } from "../types";
import { downloadCsv, toCsv } from "./csv";
import { columns, features } from "./dishTable";
import { TablePager } from "./TablePager";
import { Button } from "@/components/ui/button";

type DishesTableProps = {
  dishes: Dish[];
  categories: Category[];
};

const PAGE_SIZES = [10, 20, 50];

export function DishesTable({ dishes, categories }: DishesTableProps) {
  const table = useTable({
    features,
    columns,
    data: dishes,
    // the dish's own id, not its position: a selected dish stays selected after a sort or a filter
    getRowId: (dish) => String(dish.id),
    // the search box looks at the name and the category, not at prices or the checkboxes
    globalFilterFn: "includesString",
    getColumnCanGlobalFilter: (column) =>
      column.id === "name" || column.id === "category",
    initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
  });

  const { globalFilter, columnFilters, sorting } = table.state;
  const categoryFilter =
    (columnFilters.find((f) => f.id === "category")?.value as string) ?? "";
  const statusFilter =
    (columnFilters.find((f) => f.id === "status")?.value as string) ?? "";
  const shown = table.getFilteredRowModel().rows.length;
  const selected = table.getSelectedRowModel().rows.map((row) => row.original);
  const filtering = Boolean(globalFilter) || columnFilters.length > 0;

  return (
    <div className="grid gap-4">
      {/* The toolbar: every control writes table state, the table does the rest */}
      <div className="flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-xs font-semibold">
          Search
          <input
            type="search"
            className="field w-64"
            placeholder="Name or category"
            value={(globalFilter as string) ?? ""}
            onChange={(e) => table.setGlobalFilter(e.target.value)}
          />
        </label>
        <label className="grid gap-1 text-xs font-semibold">
          Category
          <select
            className="field w-44"
            value={categoryFilter}
            onChange={(e) =>
              table.getColumn("category")?.setFilterValue(e.target.value || undefined)
            }
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.nameEn}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-xs font-semibold">
          Status
          <select
            className="field w-40"
            value={statusFilter}
            onChange={(e) =>
              table.getColumn("status")?.setFilterValue(e.target.value || undefined)
            }
          >
            <option value="">Any status</option>
            <option value="on">On the menu</option>
            <option value="off">Hidden</option>
          </select>
        </label>
        {filtering && (
          <Button
            variant="ghost"
            onClick={() => {
              table.setGlobalFilter("");
              table.resetColumnFilters();
            }}
          >
            <X aria-hidden /> Clear filters
          </Button>
        )}
        <p className="ml-auto text-sm text-muted-foreground" aria-live="polite">
          {formatCount(shown)} of {formatCount(dishes.length)} dishes
        </p>
      </div>

      {/* What to do with the chosen rows. Sprint 2 adds "hide" and "delete" here. */}
      {selected.length > 0 && (
        <div className="flex items-center gap-3 rounded-lg bg-secondary px-4 py-2 text-sm text-secondary-foreground">
          <strong>{selected.length} selected</strong>
          <Button
            size="sm"
            variant="outline"
            onClick={() => downloadCsv("dishes.csv", toCsv(selected))}
          >
            <Download aria-hidden /> Export CSV
          </Button>
          <Button size="sm" variant="ghost" onClick={() => table.resetRowSelection()}>
            Clear selection
          </Button>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => {
                  const dir = header.column.getIsSorted();
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      className="h-11 px-4 font-semibold"
                      aria-sort={
                        dir === "asc"
                          ? "ascending"
                          : dir === "desc"
                            ? "descending"
                            : undefined
                      }
                    >
                      {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                // data-, not aria-selected: in a plain table Chrome ignores aria-selected (only grids use it);
                // the checkbox in the row already tells a screen reader "checked".
                className="border-t data-[selected=true]:bg-secondary/60"
                data-selected={row.getIsSelected()}
              >
                {row.getAllCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-2">
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
            {shown === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-muted-foreground"
                >
                  No dish matches. Clear the filters to see all {dishes.length}.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <TablePager
        pageIndex={table.state.pagination.pageIndex}
        pageCount={table.getPageCount()}
        pageSize={table.state.pagination.pageSize}
        pageSizes={PAGE_SIZES}
        onPage={(index) => table.setPageIndex(index)}
        onPageSize={(size) => table.setPageSize(size)}
      />
      <p className="sr-only" aria-live="polite">
        {sorting.length
          ? `Sorted by ${sorting[0]!.id}, ${sorting[0]!.desc ? "descending" : "ascending"}`
          : ""}
      </p>
    </div>
  );
}
