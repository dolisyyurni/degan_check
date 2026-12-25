import React from "react";
import { Product } from "@/sanity.types";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "radix-ui/accordion";
import { ChevronDown } from "lucide-react";

const ProductCharacteristics = async ({
  product,
}: {
  product: Product | null | undefined;
}) => {
  return (
    <Accordion
      type="single"
      collapsible
      className="rounded-2xl border border-shop_border bg-shop_cream px-5"
    >
      <AccordionItem value="item-1" className="border-none">
        <AccordionTrigger className="flex min-h-13 w-full items-center justify-between py-3 text-left text-base font-bold text-shop_dark_green hover:text-shop_light_green [&[data-state=open]>svg]:rotate-180">
          <span>{product?.name} Details</span>
          <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-200" />
        </AccordionTrigger>

        <AccordionContent className="space-y-3 border-t border-shop_border pb-4 pt-3 text-base text-lightColor">
          <div className="flex items-center justify-between">
            <span>Type</span>
            <span className="font-bold capitalize text-darkColor">
              {product?.variant || "—"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span>Availability</span>
            <span className="font-bold text-shop_dark_green">
              {product?.stock ? `${product.stock} Available` : "Out of Stock"}
            </span>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ProductCharacteristics;