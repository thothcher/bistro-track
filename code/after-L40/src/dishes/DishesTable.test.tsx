import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CATEGORIES, DISHES } from "@/test/fixtures";
import { DishesTable } from "./DishesTable";

function setup() {
  render(<DishesTable dishes={DISHES} categories={CATEGORIES} />);
  return userEvent.setup();
}

// the dish names in the rows that are on the screen now, top to bottom
const names = () =>
  screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => within(row).queryAllByRole("cell")[1]?.textContent ?? "");
const pageLabel = () => screen.getByText(/^Page \d+ of \d+$/).textContent;

describe("the dishes table", () => {
  it("shows the first 10 of 28 dishes", () => {
    setup();
    expect(names()).toHaveLength(10);
    expect(screen.getByText("28 of 28 dishes")).toBeInTheDocument();
    expect(pageLabel()).toBe("Page 1 of 3");
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
  });

  it("moves through the pages and changes the page size", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(pageLabel()).toBe("Page 2 of 3");
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(pageLabel()).toBe("Page 3 of 3");
    expect(names()).toHaveLength(8);
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();

    await user.selectOptions(screen.getByLabelText("Rows per page"), "50");
    expect(names()).toHaveLength(28);
    expect(pageLabel()).toBe("Page 1 of 1");
  });

  it("sorts numbers dearest first, then cheapest first, then not at all", async () => {
    const user = setup();
    const price = screen.getByRole("button", { name: "Price" });

    // TanStack Table's default: a column of numbers starts with the biggest
    await user.click(price);
    expect(names()[0]).toBe("ჰჰჰ"); // $10,000: a test row somebody left in the shared database
    expect(screen.getByRole("columnheader", { name: "Price" })).toHaveAttribute(
      "aria-sort",
      "descending",
    );

    await user.click(price);
    expect(names()[0]).toBe("Khinkali"); // $2.50
    expect(screen.getByRole("columnheader", { name: "Price" })).toHaveAttribute(
      "aria-sort",
      "ascending",
    );

    await user.click(price);
    expect(names()[0]).toBe("Baguette Tradition"); // back to the API's order (by name)
    expect(screen.getByRole("columnheader", { name: "Price" })).not.toHaveAttribute(
      "aria-sort",
    );
  });

  it("sorts text A to Z first", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Dish" }));
    await user.click(screen.getByRole("button", { name: "Dish" }));
    expect(names()[0]).toBe("ჰჰჰ"); // Z to A: the Georgian letters come after the Latin ones
  });

  it("searches names and categories", async () => {
    const user = setup();
    await user.type(screen.getByLabelText("Search"), "choc");
    expect(names().sort()).toEqual([
      "Mousse au Chocolat",
      "Pain au Chocolat",
      "Éclair au Chocolat",
    ]);
    expect(screen.getByText("3 of 28 dishes")).toBeInTheDocument();
  });

  it("filters by category and by status, and clears both", async () => {
    const user = setup();
    await user.selectOptions(screen.getByLabelText("Category"), "desserts");
    expect(screen.getByText("6 of 28 dishes")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Category"), "");
    await user.selectOptions(screen.getByLabelText("Status"), "off");
    expect(names()).toEqual(["Khinkali"]);

    await user.click(screen.getByRole("button", { name: /clear filters/i }));
    expect(screen.getByText("28 of 28 dishes")).toBeInTheDocument();
  });

  it("goes back to page 1 when a filter leaves fewer pages", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: "Next page" }));
    await user.click(screen.getByRole("button", { name: "Next page" }));
    await user.type(screen.getByLabelText("Search"), "soup");

    expect(names()).toEqual(["French Onion Soup"]); // not an empty page 3
    expect(pageLabel()).toBe("Page 1 of 1");
  });

  it("says so when nothing matches", async () => {
    const user = setup();
    await user.type(screen.getByLabelText("Search"), "pizza");
    expect(screen.getByText(/No dish matches/)).toBeInTheDocument();
  });

  it("keeps the same dishes selected after a sort", async () => {
    const user = setup();
    await user.click(screen.getByRole("checkbox", { name: "Select Coq au Vin" }));
    await user.click(screen.getByRole("checkbox", { name: "Select Baguette Tradition" }));
    expect(screen.getByText("2 selected")).toBeInTheDocument();

    // dearest first: Coq au Vin ($32) stays on page 1, the Baguette ($5) moves to page 3
    await user.click(screen.getByRole("button", { name: "Price" }));

    expect(screen.getByText("2 selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Select Coq au Vin" })).toBeChecked();
    expect(
      screen.getByRole("checkbox", { name: "Select Champagne Brut (glass)" }),
    ).not.toBeChecked();
    await user.click(screen.getByRole("button", { name: "Next page" }));
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(
      screen.getByRole("checkbox", { name: "Select Baguette Tradition" }),
    ).toBeChecked();
  });

  it("keeps the selection on the same dish when the list itself changes", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<DishesTable dishes={DISHES} categories={CATEGORIES} />);
    await user.click(screen.getByRole("checkbox", { name: "Select Coq au Vin" }));

    // the next fetch: somebody deleted the Baguette, the first row of the list
    rerender(<DishesTable dishes={DISHES.slice(1)} categories={CATEGORIES} />);

    expect(screen.getByText("1 selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Select Coq au Vin" })).toBeChecked();
  });

  it("selects every dish of this page with the header box", async () => {
    const user = setup();
    const all = screen.getByRole("checkbox", { name: "Select all dishes on this page" });

    await user.click(screen.getByRole("checkbox", { name: "Select Coq au Vin" }));
    expect(all).toHaveProperty("indeterminate", true);

    await user.click(all);
    expect(all).toBeChecked();
    expect(screen.getByText("10 selected")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear selection" }));
    expect(screen.queryByText(/selected$/)).not.toBeInTheDocument();
  });

  it("exports only the selected dishes", async () => {
    const user = setup();
    let saved: Blob | undefined;
    URL.createObjectURL = vi.fn((blob: Blob) => {
      saved = blob;
      return "blob:dishes";
    });
    URL.revokeObjectURL = vi.fn();
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});

    await user.click(screen.getByRole("checkbox", { name: "Select Coq au Vin" }));
    await user.click(screen.getByRole("button", { name: /export csv/i }));

    const text = await saved!.text();
    expect(text.split("\r\n")).toEqual([
      "id,name,category,price,available",
      "5,Coq au Vin,main-courses,32,true",
    ]);
  });
});
