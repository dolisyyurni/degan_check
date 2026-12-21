import InfoPage from "@/components/InfoPage";

export default function AboutPage() {
  return (
    <InfoPage title="About Us" description="Get to know Degan Check and what we offer.">
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Fresh choices for everyday</h2>
        <p className="mt-2 leading-7">Degan Check is an online shop for coconut water, drinks, snacks, coffee, and other everyday favorites. Browse the shop to see current products and availability.</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Shop with us</h2>
        <p className="mt-2 leading-7">Create an account to manage your cart, delivery addresses, and order history. If you need help with a product or order, visit our contact page.</p>
      </section>
    </InfoPage>
  );
}
