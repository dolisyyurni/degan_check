import {
  GitCompareArrows,
  Headset,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Title } from "./ui/text";

const orderSteps = [
  {
    step: "1",
    title: "Choose Your Products",
    description:
      "Browse foods or drinks, then press the green Add to Cart button.",
  },
  {
    step: "2",
    title: "Pay Easily with QRIS",
    description:
      "Open your Cart, fill your address, scan the QRIS code, and upload proof.",
  },
  {
    step: "3",
    title: "Delivered Fresh to You",
    description:
      "Our team checks your order carefully and delivers it fresh from Lampung.",
  },
];

const extraData = [
  {
    title: "Free Delivery",
    description: "Free shipping on orders over Rp 121.000",
    icon: <Truck className="h-7 w-7" />,
  },
  {
    title: "Easy Return",
    description: "Simple replacement if items arrive damaged",
    icon: <GitCompareArrows className="h-7 w-7" />,
  },
  {
    title: "Friendly Support",
    description: "Helpful customer service ready to assist",
    icon: <Headset className="h-7 w-7" />,
  },
  {
    title: "Quality Checked",
    description: "Freshness verified by our team daily",
    icon: <ShieldCheck className="h-7 w-7" />,
  },
];

const CustomerService = async () => {
  return (
    <div className="space-y-12 pb-6">
      <section className="rounded-3xl bg-shop_dark_green p-6 text-white shadow-md sm:p-8 lg:p-10">
        <div className="space-y-2 pb-6 border-b border-white/15">
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-300">
            Simple Guide
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            How to Order in 3 Easy Steps
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {orderSteps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-5"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-300 text-xl font-extrabold text-shop_dark_green">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-base leading-relaxed text-emerald-50">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-shop_border bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-6 space-y-1">
          <p className="text-sm font-bold uppercase tracking-wider text-shop_light_green">
            Why Shop With Us
          </p>
          <Title>Customer Service & Guarantees</Title>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {extraData.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-2xl border border-shop_border bg-shop_cream p-5 hover:border-shop_light_green/50 hover:bg-shop_mint/50 hoverEffect"
            >
              <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-shop_mint text-shop_dark_green">
                {item.icon}
              </span>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-darkColor">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base leading-snug text-lightColor">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CustomerService;