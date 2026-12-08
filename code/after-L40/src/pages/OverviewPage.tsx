import { useQuery } from "@tanstack/react-query";
import { Activity, DollarSign, ReceiptText, UserCheck, Users } from "lucide-react";
import { ApiError } from "../lib/api";
import { formatCount, formatPrice, formatTime } from "../lib/format";
import { dashboardQuery } from "../queries/admin";
import { Button } from "@/components/ui/button";

// The first screen of the day: five numbers and the five dishes people order most.
// Charts are sprint 2 (BACKLOG.md); sprint 1 makes the numbers true and the page safe.
export function OverviewPage() {
  const { data, error, isPending, refetch } = useQuery(dashboardQuery);

  if (isPending)
    return <p className="text-sm text-muted-foreground">Loading the numbers…</p>;
  if (error) {
    // 403: the server's lock held, even if a guard was fooled
    const forbidden = error instanceof ApiError && error.status === 403;
    return (
      <section className="card grid gap-3" role="alert">
        <h1 className="page-title">
          {forbidden ? "Managers only" : "The numbers did not load"}
        </h1>
        <p className="text-sm text-muted-foreground">{error.message}</p>
        {!forbidden && (
          <Button variant="outline" className="w-fit" onClick={() => void refetch()}>
            Try again
          </Button>
        )}
      </section>
    );
  }

  const stats = [
    { label: "Revenue", value: formatPrice(data.totalRevenue), icon: DollarSign },
    { label: "Orders", value: formatCount(data.totalOrders), icon: ReceiptText },
    { label: "Active orders", value: formatCount(data.activeOrders), icon: Activity },
    { label: "Active users", value: formatCount(data.activeUsers), icon: UserCheck },
    { label: "Registered users", value: formatCount(data.registeredUsers), icon: Users },
  ];
  const most = Math.max(1, ...data.topDishes.map((d) => d.timesOrdered));

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="page-title">Overview</h1>
        <p className="page-lead">
          Updated at {formatTime(data.generatedAt)}, straight from the API.
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" aria-label="Key numbers">
        {stats.map(({ label, value, icon: Icon }) => (
          <li key={label} className="card">
            <p className="label flex items-center justify-between">
              {label} <Icon className="size-4 text-primary" aria-hidden />
            </p>
            <p className="mt-2 text-2xl font-bold tabular-nums">{value}</p>
          </li>
        ))}
      </ul>

      <section className="card" aria-labelledby="top-dishes">
        <h2 id="top-dishes" className="font-bold">
          Ordered most
        </h2>
        <ol className="mt-4 grid gap-3">
          {data.topDishes.map((dish) => (
            <li
              key={dish.dishId}
              className="grid grid-cols-[12rem_1fr_3rem] items-center gap-3 text-sm"
            >
              <span className="truncate font-medium">{dish.name}</span>
              <span className="h-2 rounded-full bg-secondary" aria-hidden>
                <span
                  className="block h-2 rounded-full bg-primary"
                  style={{ width: `${(dish.timesOrdered / most) * 100}%` }}
                />
              </span>
              <span className="text-right tabular-nums">{dish.timesOrdered}×</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
