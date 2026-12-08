import { queryOptions } from "@tanstack/react-query";
import { authApi } from "../auth/session";
import { request } from "../lib/api";
import type { Category, Dashboard, Dish } from "../types";

// All the data of sprint 1, in one file: the contract with the API, read before any page was built.
//   public:     the dishes and the categories (the shop reads them too)
//   Admin only: the dashboard numbers (401 without a token, 403 for any other role)

export const dishesQuery = queryOptions({
  queryKey: ["dishes"],
  queryFn: () => request<Dish[]>("/api/v1/enterprise/dishes"),
});

export const categoriesQuery = queryOptions({
  queryKey: ["categories"],
  queryFn: () => request<Category[]>("/api/v1/enterprise/categories"),
  staleTime: 10 * 60_000, // five categories that change once a season
});

export const dashboardQuery = queryOptions({
  queryKey: ["admin", "dashboard"],
  queryFn: () => authApi<Dashboard>("/api/v1/enterprise/admin/dashboard"),
});
