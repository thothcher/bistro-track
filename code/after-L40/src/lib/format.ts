const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const whole = new Intl.NumberFormat("en-US");

// 32 → "$32.00", 10000 → "$10,000.00", 2309.5 → "$2,309.50"
export function formatPrice(price: number) {
  return money.format(price);
}

// 1234 → "1,234"
export function formatCount(value: number) {
  return whole.format(value);
}

// "2026-12-05T23:42:59Z" → "23:42" in the manager's own time zone
export function formatTime(iso: string, timeZone?: string) {
  return new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  });
}
