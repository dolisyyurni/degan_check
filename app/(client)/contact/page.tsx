import InfoPage from "@/components/InfoPage";
import { Clock3, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <InfoPage
      title="Contact Us"
      description="Questions about products or an order? Get in touch with the Degan Check team."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-shop_border bg-shop_cream p-5">
          <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-shop_mint text-shop_dark_green">
            <MapPin className="h-6 w-6" />
          </span>
          <h2 className="text-lg font-bold text-darkColor">Visit us</h2>
          <p className="mt-1 text-base text-lightColor">Lampung, Indonesia</p>
        </section>
        <section className="rounded-2xl border border-shop_border bg-shop_cream p-5">
          <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-shop_mint text-shop_dark_green">
            <Clock3 className="h-6 w-6" />
          </span>
          <h2 className="text-lg font-bold text-darkColor">Working hours</h2>
          <p className="mt-1 text-base text-lightColor">
            Mon, Wed–Sun: 08:00–18:00
          </p>
        </section>
        <section className="rounded-2xl border border-shop_border bg-shop_cream p-5 sm:col-span-2">
          <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-shop_mint text-shop_dark_green">
            <Mail className="h-6 w-6" />
          </span>
          <h2 className="text-lg font-bold text-darkColor">Email us</h2>
          <a
            className="mt-1 inline-block text-base font-bold text-shop_dark_green underline underline-offset-4 hover:text-shop_light_green"
            href="mailto:degancheck@gmail.com"
          >
            degancheck@gmail.com
          </a>
        </section>
      </div>
      <p className="rounded-xl bg-shop_mint px-4 py-3 text-base font-medium text-shop_dark_green">
        Tip: For order questions, please include your order number so we can help you faster.
      </p>
    </InfoPage>
  );
}
