import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";

export async function GET(request: Request) {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) {
    console.error("SANITY_API_READ_TOKEN is not configured for the product API.");
    return Response.json({ error: "Product service is not configured." }, { status: 503 });
  }

  const params = new URL(request.url).searchParams;
  const variant = params.get("variant");
  const category = params.get("category");
  const minParam = params.get("minPrice");
  const maxParam = params.get("maxPrice");
  const minPrice = minParam === null ? 0 : Number(minParam);
  const maxPrice = maxParam === null ? null : Number(maxParam);

  if (
    (variant !== null && variant !== "food" && variant !== "drinks") ||
    (category !== null && !/^[a-z0-9-]{1,100}$/.test(category)) ||
    !Number.isFinite(minPrice) || minPrice < 0 ||
    (maxPrice !== null && (!Number.isFinite(maxPrice) || maxPrice < minPrice))
  ) {
    return Response.json({ error: "Invalid product filters." }, { status: 400 });
  }

  const client = createClient({ projectId, dataset, apiVersion, token, useCdn: true });
  const query = `*[_type == "product"
    && (!defined($variant) || variant == $variant)
    && (!defined($category) || references(*[_type == "category" && slug.current == $category]._id))
    && price >= $minPrice
    && (!defined($maxPrice) || price <= $maxPrice)]
    | order(name asc) { ..., "category": category[]->title }`;

  try {
    const products = await client.fetch(query, { variant, category, minPrice, maxPrice });
    return Response.json(products);
  } catch (error) {
    console.error("Sanity product query failed:", error);
    return Response.json({ error: "Could not load products." }, { status: 502 });
  }
}
