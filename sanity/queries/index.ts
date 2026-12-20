import { sanityFetch } from "../lib/live";
import { LATEST_BLOGS_QUERY, PRODUCT_BY_SLUG_QUERY, MY_ORDERS_QUERY } from "./query";
import type { Category, Product } from "@/sanity.types";

const getCategories=async (quantity?: number): Promise<Category[]> => {
    try {
        const query = quantity 
        ? `*[_type == 'category'] | order(name asc) [0...$quantity] {..., "productCount": count(*[_type == "product" && references(^._id)])}`
        : `*[_type == 'category'] | order(name asc) {..., "productCount": count(*[_type == "product" && references(^._id)])}`;

        const {data}=await sanityFetch({query, params: quantity ? {quantity} : {} })

        return (data ?? []) as Category[];

    } catch (error) {
        console.log("Error fetching categories:", error);
        return[];
    }
}

const getLatestBlogs = async () => {
    try {
        const { data } = await sanityFetch({ query: LATEST_BLOGS_QUERY });
        return data ?? [];
    } catch (error) {
        console.log("Error fetching latest blogs:", error);
        return [];
    }
}

const getProductBySlug = async (slug: string): Promise<(Product & { reviews?: Array<{ _id: string; authorName?: string; rating?: number; comment?: string; _createdAt?: string }> }) | null> => {
    try {
        const product = await sanityFetch({ query: PRODUCT_BY_SLUG_QUERY, params: { slug } });
        return (product?.data as Product & { reviews?: Array<{ _id: string; authorName?: string; rating?: number; comment?: string; _createdAt?: string }> } | null) ?? null;
    } catch (error) {
        console.log("Error fetching product by ID:", error);
        return null;
    }
}

const getMyOrders = async (userId: string) => {
  try {
    const orders = await sanityFetch({
      query: MY_ORDERS_QUERY,
      params: { userId },
    });
    return orders?.data || null;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
};

export { getCategories, getLatestBlogs, getProductBySlug, getMyOrders };
