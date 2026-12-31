// types/product.ts
export interface ProductRaw {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: string;
  numericPrice: number;
  oldPrice?: string;
  badge?: string;
  imageKey: string;
  description: string;
  dimensions: string;
  material: string;
}

export interface Product extends ProductRaw {
  image: any;
}

export const SORT_OPTIONS = [
  'Sort: Featured',
  'Price: Low to high',
  'Price: High to low',
  'Newest',
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number];