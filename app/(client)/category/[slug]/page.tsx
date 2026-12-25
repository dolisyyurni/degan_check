import CategoryProduct from "@/components/CategoryProduct";
import Container from "@/components/Container";
import { Title } from "@/components/ui/text";
import { getCategories } from "@/sanity/queries";
import { notFound } from "next/navigation";
import React from "react";

const CategoryPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const categories = await getCategories();
  const activeCategory = categories?.find(
    (category) => category.slug?.current === slug
  );
  if (!activeCategory) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-shop_cream py-6 md:py-10">
      <Container className="space-y-4">
        <div className="rounded-2xl border border-shop_border bg-white p-6 shadow-xs">
          <p className="text-sm font-bold uppercase tracking-wider text-shop_light_green">
            Category
          </p>
          <Title className="mt-1">
            {activeCategory.title || slug}
          </Title>
        </div>

        <CategoryProduct categories={categories} slug={slug} />
      </Container>
    </div>
  );
};

export default CategoryPage;
