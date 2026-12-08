// Shapes from the Le Bistro API (srmsapi.stepacademy.ge/swagger). The back office reads
// the same API as the shop; it only adds the endpoints that need the Admin role.

// GET /api/v1/enterprise/dishes (public). 28 rows on 2026-12-06, written by people:
// two of them are test rows somebody left behind ("ჰჰჰ" at $10,000 and "bvvbv").
export type Dish = {
  id: number;
  name: string;
  description: string;
  price: number;
  categorySlug: string;
  categoryName: string;
  imageUrl: string | null;
  isAvailable: boolean;
};

// GET /api/v1/enterprise/categories (public)
export type Category = {
  id: number;
  slug: string;
  nameEn: string;
  sortOrder: number;
  dishCount: number;
};

// POST /api/v1/auth/login and POST /api/v1/auth/refresh.
// The access token lives 2 minutes; the refresh token changes every time it is used.
export type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
};

// GET /api/v1/auth/me
export type UserProfile = {
  id: string;
  email: string | null;
  displayName: string | null;
  role: string | null;
};

export type Role = "admin" | "waiter" | "kitchen" | "student";

// What the back office remembers about the signed-in person (in sessionStorage, see authStore.ts)
export type Session = {
  token: string;
  refreshToken: string;
  user: { email: string; displayName: string | null; role: Role };
};

// GET /api/v1/enterprise/admin/dashboard: Admin only (401 without a token, 403 for other roles)
export type TopDish = {
  dishId: number;
  name: string;
  timesOrdered: number;
};

export type Dashboard = {
  totalOrders: number;
  totalRevenue: number;
  activeOrders: number;
  topDishes: TopDish[];
  activeUsers: number;
  registeredUsers: number;
  generatedAt: string;
};

// GET /api/v1/enterprise/dishes/paged?page=1&size=10: one page, and the size of the whole list
export type Paged<T> = {
  items: T[];
  totalCount: number;
  hasNext: boolean;
  page: number;
  size: number;
};
