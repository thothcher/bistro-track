// Shapes from the Le Bistro API (srmsapi.stepacademy.ge/swagger)
export type Dish = {
  id: number;
  name: string;
  description: string;
  price: number;
  categorySlug: string;
  categoryName: string;
  imageUrl: string;
  isAvailable: boolean;
};

// GET /api/v1/enterprise/categories
export type Category = {
  id: number;
  slug: string;
  nameEn: string;
  nameKa: string;
  sortOrder: number;
  dishCount: number;
};

// One line of the order: which dish, how many
export type CartItem = {
  dish: Dish;
  qty: number;
};
