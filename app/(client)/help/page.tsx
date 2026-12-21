import InfoPage from "@/components/InfoPage";
import Link from "next/link";

export default function HelpPage() {
  return (
    <InfoPage title="Help" description="Find help with shopping, checkout, and your account.">
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Shopping and checkout</h2>
        <p className="mt-2 leading-7">Add products to your cart and sign in to continue. At checkout, choose a delivery address and follow the QRIS payment instructions. Upload your payment receipt in the checkout dialog after paying.</p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-gray-900">Orders</h2>
        <p className="mt-2 leading-7">Open Orders from the header while signed in to view your order history. Keep your order number handy if you contact support.</p>
      </section>
      <p>Still need help? Visit <Link className="font-semibold text-shop_dark_green underline" href="/contact">Contact Us</Link> or email <a className="font-semibold text-shop_dark_green underline" href="mailto:degancheck@gmail.com">degancheck@gmail.com</a>.</p>
    </InfoPage>
  );
}
