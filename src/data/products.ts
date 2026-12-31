// data/products.ts
import rawProducts from './products.json';
import { Product, ProductRaw } from '../types/product';

export const IMAGE_MAP: Record<string, any> = {
  'product-1': require('../../assets/images/product-1.png'),
  'product-2': require('../../assets/images/product-2.png'),
  'product-3': require('../../assets/images/product-3.png'),
  'product-4': require('../../assets/images/product-4.png'),
  'product-5': require('../../assets/images/product-5.png'),
  'product-6': require('../../assets/images/product-6.png'),
  'product-7': require('../../assets/images/product-7.png'),
  'product-8': require('../../assets/images/product-8.png'),
  'product-9': require('../../assets/images/product-9.png'),
  'product-10': require('../../assets/images/product-10.png'),
  'product-11': require('../../assets/images/product-11.png'),
  'product-12': require('../../assets/images/product-12.png'),
};

export function getProductImage(imageKey?: string) {
  if (!imageKey) return IMAGE_MAP['product-1'];
  return IMAGE_MAP[imageKey] ?? IMAGE_MAP['product-1'];
}

export const PRODUCTS: Product[] = (rawProducts as ProductRaw[]).map((item) => ({
  ...item,
  image: getProductImage(item.imageKey),
}));