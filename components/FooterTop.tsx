import React from "react";
import { MapPin, Clock, Mail } from "lucide-react";

interface ContactItemData {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

const data: ContactItemData[] = [
  {
    title: "Visit Us",
    subtitle: "Lampung, Indonesia",
    icon: <MapPin className="h-6 w-6" />,
  },
  {
    title: "Opening Hours",
    subtitle: "Mon, Wed–Sun: 08:00 AM – 06:00 PM",
    icon: <Clock className="h-6 w-6" />,
  },
  {
    title: "Email Us",
    subtitle: "degancheck@gmail.com",
    icon: <Mail className="h-6 w-6" />,
  },
];

const FooterTop = () => {
  return (
    <div className="grid grid-cols-1 gap-4 border-b border-shop_border py-8 md:grid-cols-3">
      {data?.map((item, index) => (
        <div
          key={index}
          className="flex items-center gap-4 rounded-2xl border border-shop_border bg-shop_cream p-5 hover:border-shop_light_green/50 hover:bg-shop_mint/50 hoverEffect"
        >
          <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-shop_dark_green text-white shadow-sm">
            {item.icon}
          </span>
          <div>
            <h3 className="text-base font-bold text-darkColor">{item.title}</h3>
            <p className="mt-0.5 text-sm sm:text-base text-lightColor">
              {item.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FooterTop;