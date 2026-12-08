import { describe, expect, it } from "vitest";
import { DISHES } from "@/test/fixtures";
import type { Dish } from "@/types";
import { toCsv } from "./csv";

const dish = (name: string): Dish => ({ ...DISHES[0]!, name });

describe("toCsv", () => {
  it("writes a header and one line per dish", () => {
    const lines = toCsv([DISHES[0]!]).split("\r\n");
    expect(lines).toEqual([
      "id,name,category,price,available",
      "14,Baguette Tradition,pastries,5,true",
    ]);
  });

  it("quotes a name with a comma or a quote", () => {
    expect(toCsv([dish('Fish, "fresh"')])).toContain('"Fish, ""fresh"""');
  });

  it("turns a formula into plain text (CSV injection)", () => {
    const csv = toCsv([
      dish('=HYPERLINK("https://evil.example","Click")'),
      dish("+1 bonus"),
      dish("@SUM(A1)"),
    ]);
    expect(csv).toContain(`"'=HYPERLINK(""https://evil.example"",""Click"")"`);
    expect(csv).toContain("'+1 bonus");
    expect(csv).toContain("'@SUM(A1)");
  });
});
