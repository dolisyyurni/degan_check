import InfoPage from "@/components/InfoPage";

export default function PrivacyPolicyPage() {
  return (
    <InfoPage title="Privacy Policy" description="How Degan Check uses information needed to provide the shop and order services.">
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Information we use</h2>
        <p className="mt-2 leading-7">When you use the shop, we may process account details, contact information, delivery addresses, cart contents, and order information so the site can provide sign-in, checkout, delivery, and order history features.</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Payments and order records</h2>
        <p className="mt-2 leading-7">QRIS payment instructions are shown during checkout. If you submit a payment receipt, the image is stored with our image hosting provider and its link is attached to the order for payment review.</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Questions</h2>
        <p className="mt-2 leading-7">For questions about information associated with your account or order, contact us at <a className="text-shop_dark_green underline" href="mailto:degancheck@gmail.com">degancheck@gmail.com</a>.</p>
      </section>
    </InfoPage>
  );
}
