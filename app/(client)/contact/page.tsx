import InfoPage from "@/components/InfoPage";
import { Clock3, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <InfoPage title="Contact Us" description="Questions about products or an order? Get in touch with the Degan Check team.">
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border p-4">
          <MapPin className="mb-3 text-shop_dark_green" />
          <h2 className="font-semibold text-gray-900">Visit us</h2>
          <p className="mt-1">Lampung, Indonesia</p>
        </section>
        <section className="rounded-lg border p-4">
          <Clock3 className="mb-3 text-shop_dark_green" />
          <h2 className="font-semibold text-gray-900">Working hours</h2>
          <p className="mt-1">Mon, Wed–Sun: 08:00–18:00</p>
        </section>
        <section className="rounded-lg border p-4 sm:col-span-2">
          <Mail className="mb-3 text-shop_dark_green" />
          <h2 className="font-semibold text-gray-900">Email us</h2>
          <a className="mt-1 inline-block text-shop_dark_green underline" href="mailto:degancheck@gmail.com">degancheck@gmail.com</a>
        </section>
      </div>
      <p className="text-sm text-gray-500">For order questions, include your order number so we can help you faster.</p>
    </InfoPage>
  );
}
