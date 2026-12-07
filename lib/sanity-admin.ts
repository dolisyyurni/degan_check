
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error("Sanity environment variables are incomplete.");
}

export const sanityAdmin = createClient({
  projectId,
  dataset,
  apiVersion: "2026-12-07",
  useCdn: false,
  token,
});
