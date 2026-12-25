import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import React from "react";
import { cn } from "@/lib/utils";

const priceArray = [
  { title: "Under Rp 20.000", value: "0-20000" },
  { title: "Rp 10.000 – Rp 20.000", value: "10000-20000" },
  { title: "Rp 20.000 – Rp 30.000", value: "20000-30000" },
  { title: "Rp 30.000 – Rp 40.000", value: "30000-40000" },
  { title: "Rp 40.000 – Rp 50.000", value: "40000-50000" },
  { title: "Over Rp 50.000", value: "50000+" },
];

interface Props {
  selectedPrice?: string | null;
  setSelectedPrice: React.Dispatch<React.SetStateAction<string | null>>;
}

const PriceList = ({ selectedPrice, setSelectedPrice }: Props) => {
  return (
    <div className="w-full rounded-2xl border border-shop_border bg-white p-5 shadow-xs">
      <h3 className="border-b border-shop_border pb-3 text-base font-bold text-shop_dark_green">
        Price Range
      </h3>

      <RadioGroup
        className="mt-3 space-y-1.5"
        value={selectedPrice || ""}
        onValueChange={(value) => setSelectedPrice(value)}
      >
        {priceArray.map((price) => {
          const isSelected = selectedPrice === price.value;
          return (
            <label
              key={price.value}
              htmlFor={`price-${price.value}`}
              className={cn(
                "flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-base hoverEffect",
                isSelected
                  ? "bg-shop_mint font-bold text-shop_dark_green"
                  : "text-darkColor hover:bg-shop_cream"
              )}
            >
              <RadioGroupItem
                value={price.value}
                id={`price-${price.value}`}
                className="h-5 w-5 border-shop_dark_green/40"
              />
              <Label
                htmlFor={`price-${price.value}`}
                className="flex-1 cursor-pointer text-base font-inherit"
              >
                {price.title}
              </Label>
            </label>
          );
        })}
      </RadioGroup>

      {selectedPrice && (
        <button
          type="button"
          onClick={() => setSelectedPrice(null)}
          className="mt-3 text-sm font-bold text-shop_light_green underline underline-offset-4 hover:text-shop_dark_green hoverEffect"
        >
          Clear price filter
        </button>
      )}
    </div>
  );
};

export default PriceList;
