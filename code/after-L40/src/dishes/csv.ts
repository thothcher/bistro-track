import type { Dish } from "../types";

// A cell that starts with = + - @ (or a tab / return) is a FORMULA to Excel and Google Sheets.
// The dish names come from an API anyone with an admin account can write to: a name like
// =HYPERLINK("https://evil.example","Click") would become a live link in the manager's sheet.
// A leading apostrophe makes the spreadsheet show it as plain text (OWASP: CSV injection).
function cell(value: string | number | boolean) {
  let text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function toCsv(dishes: Dish[]) {
  const header = ["id", "name", "category", "price", "available"];
  const rows = dishes.map((d) =>
    [d.id, d.name, d.categorySlug, d.price, d.isAvailable].map(cell).join(","),
  );
  return [header.join(","), ...rows].join("\r\n");
}

// Saves the text as a file, in the browser, without a server
export function downloadCsv(filename: string, csv: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
