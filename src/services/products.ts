// services/products.ts
import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import rawProducts from '../data/products.json';
import { getProductImage, PRODUCTS } from '../data/products';
import { Product, ProductRaw } from '../types/product';
import { getFirebaseDb } from './firebase';

const PRODUCTS_COLLECTION = 'products';

function toProduct(raw: ProductRaw): Product {
  return {
    id: String(raw.id),
    slug: String(raw.slug ?? ''),
    name: String(raw.name ?? ''),
    category: String(raw.category ?? ''),
    price: String(raw.price ?? ''),
    numericPrice: Number(raw.numericPrice ?? 0),
    oldPrice: raw.oldPrice ? String(raw.oldPrice) : undefined,
    badge: raw.badge ? String(raw.badge) : undefined,
    imageKey: String(raw.imageKey ?? 'product-1'),
    description: String(raw.description ?? ''),
    dimensions: String(raw.dimensions ?? ''),
    material: String(raw.material ?? ''),
    image: getProductImage(raw.imageKey),
  };
}

/**
 * Đẩy toàn bộ data/products.json lên Firestore collection `products`.
 * Dùng id làm document ID nên bấm lại nhiều lần không bị nhân bản.
 */
export async function seedProductsToFirestore(): Promise<number> {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error('Firebase Firestore is not configured.');
  }

  const list = rawProducts as ProductRaw[];
  const batch = writeBatch(db);

  for (const item of list) {
    const ref = doc(db, PRODUCTS_COLLECTION, String(item.id));
    batch.set(
      ref,
      {
        id: String(item.id),
        slug: item.slug,
        name: item.name,
        category: item.category,
        price: item.price,
        numericPrice: item.numericPrice,
        ...(item.oldPrice ? { oldPrice: item.oldPrice } : {}),
        ...(item.badge ? { badge: item.badge } : {}),
        imageKey: item.imageKey,
        description: item.description,
        dimensions: item.dimensions,
        material: item.material,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  }

  await batch.commit();
  return list.length;
}

export async function fetchProductsFromFirestore(): Promise<Product[]> {
  const db = getFirebaseDb();
  if (!db) return PRODUCTS;

  const snap = await getDocs(collection(db, PRODUCTS_COLLECTION));
  if (snap.empty) return PRODUCTS;

  return snap.docs
    .map((d) => toProduct({ ...(d.data() as ProductRaw), id: d.id }))
    .sort((a, b) => Number(a.id) - Number(b.id));
}

export async function fetchProductByIdFromFirestore(
  id: string
): Promise<Product | null> {
  const db = getFirebaseDb();
  if (!db) {
    return (
      PRODUCTS.find((p) => p.id === id || p.slug === id || p.imageKey === id) ??
      null
    );
  }

  const directSnap = await getDoc(doc(db, PRODUCTS_COLLECTION, id));
  if (directSnap.exists()) {
    return toProduct({
      ...(directSnap.data() as ProductRaw),
      id: directSnap.id,
    });
  }

  const all = await fetchProductsFromFirestore();
  return (
    all.find((p) => p.id === id || p.slug === id || p.imageKey === id) ?? null
  );
}