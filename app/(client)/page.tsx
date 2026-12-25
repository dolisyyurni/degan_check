import React from "react";
import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import ProductGrid from "@/components/ProductGrid";
import HomeCategories from "@/components/HomeCategories";
import { getCategories } from "@/sanity/queries";
import CustomerService from "@/components/CustomerService";

const Home = async () => {
  const categories = await getCategories(6);

  return (
    <Container className="space-y-12 py-6 md:space-y-16 md:py-10">
      <HomeBanner />
      <section aria-labelledby="featured-menu-heading">
        <ProductGrid />
      </section>
      <section id="categories" aria-labelledby="popular-categories-heading">
        <HomeCategories
          categories={
            categories as Parameters<typeof HomeCategories>[0]["categories"]
          }
        />
      </section>
      <CustomerService />
    </Container>
  );
};

export default Home;