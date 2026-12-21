import InfoPage from "@/components/InfoPage";

export default function TermsConditionsPage() {
  return (
    <InfoPage title="Terms & Conditions" description="Please review these basic terms when using the Degan Check online shop.">
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Orders</h2>
        <p className="mt-2 leading-7">Product availability and prices are shown on the shop. An order is recorded after checkout. Review your order details and contact us if you notice an issue.</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-gray-900">QRIS payments</h2>
        <p className="mt-2 leading-7">Follow the amount and payment instructions shown at checkout. Upload a clear payment receipt after paying so the order can be reviewed. A submitted receipt is not an automatic bank payment confirmation.</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Account and help</h2>
        <p className="mt-2 leading-7">Keep your account and delivery information accurate. For questions about an order, contact the shop and provide its order number.</p>
      </section>
    </InfoPage>
  );
}
