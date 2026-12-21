import InfoPage from "@/components/InfoPage";

const faqs = [
  ["How do I place an order?", "Add products to your cart, sign in, choose or add a delivery address, and continue to checkout."],
  ["How can I pay?", "Checkout currently provides QRIS instructions. Scan the QRIS and pay the amount shown."],
  ["Where do I send my payment receipt?", "After checkout, upload a PNG, JPG, or WebP receipt in the QRIS dialog. The receipt is attached to your order and sent to the admin notification flow."],
  ["Where can I see my orders?", "Sign in and open Orders from the site header to view your order history."],
  ["How do I get help?", "Visit the Contact Us page and email degancheck@gmail.com with your order number if your question is about an order."],
];

export default function FAQsPage() {
  return (
    <InfoPage title="FAQs" description="Answers to common questions about shopping and orders.">
      {faqs.map(([question, answer]) => (
        <section key={question}>
          <h2 className="text-lg font-semibold text-gray-900">{question}</h2>
          <p className="mt-2 leading-7">{answer}</p>
        </section>
      ))}
    </InfoPage>
  );
}
