import { cache } from "react";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import Product, { ProductColor } from "@/models/Product";

export interface SerializedProduct {
  _id: string;
  title: string;
  description: string;
  price: number;
  discountPrice?: number | null;
  keyFeatures: string[];
  images: string[];
  stock: number;
  category: string;
  subcategory?: string;
  isTrending?: boolean;
  colors?: ProductColor[];
  avgRating?: number;
  reviewCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Fetches a single product by MongoDB ObjectId, memoized per request via React cache.
 * Returns null for invalid ObjectIds or missing documents.
 */
export const getProductById = cache(async (id: string): Promise<SerializedProduct | null> => {
  if (!id || !mongoose.isValidObjectId(id)) {
    return null;
  }

  try {
    await connectToDatabase();
    const doc = await Product.findById(id).lean();
    if (!doc) return null;

    return {
      _id: String(doc._id),
      title: String(doc.title ?? ""),
      description: String(doc.description ?? ""),
      price: Number(doc.price ?? 0),
      discountPrice: doc.discountPrice != null ? Number(doc.discountPrice) : null,
      keyFeatures: Array.isArray(doc.keyFeatures) ? doc.keyFeatures.map(String) : [],
      images: Array.isArray(doc.images) ? doc.images.map(String) : [],
      stock: Number(doc.stock ?? 0),
      category: String(doc.category ?? ""),
      subcategory: doc.subcategory ? String(doc.subcategory) : undefined,
      isTrending: Boolean(doc.isTrending),
      colors: Array.isArray(doc.colors) ? doc.colors : [],
      avgRating: doc.avgRating != null ? Number(doc.avgRating) : 0,
      reviewCount: doc.reviewCount != null ? Number(doc.reviewCount) : 0,
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
      updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
    };
  } catch (error) {
    console.error("getProductById error:", error);
    return null;
  }
});

export interface CategorySummary {
  count: number;
  minPrice: number | null;
}

/**
 * Returns live product count and starting price for a category (or entire store).
 * Gracefully falls back when DB is unavailable (e.g. offline static build).
 */
export const getCategorySummary = cache(async (category?: string): Promise<CategorySummary> => {
  try {
    await connectToDatabase();
    const filter = category ? { category: new RegExp(`^${category}$`, "i") } : {};
    const products = await Product.find(filter)
      .select("price discountPrice")
      .lean();

    if (!products.length) {
      return { count: 0, minPrice: null };
    }

    let minPrice = Infinity;
    for (const item of products) {
      const regular = Number(item.price ?? 0);
      const discount = Number(item.discountPrice ?? 0);
      const effective = discount > 0 && discount < regular ? discount : regular;
      if (effective > 0 && effective < minPrice) {
        minPrice = effective;
      }
    }

    return {
      count: products.length,
      minPrice: Number.isFinite(minPrice) ? minPrice : null,
    };
  } catch {
    return { count: 0, minPrice: null };
  }
});
