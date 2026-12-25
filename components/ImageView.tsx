"use client";

import React from "react";
import { urlFor } from "@/sanity/lib/image";
import {
  internalGroqTypeReferenceTo,
  SanityImageCrop,
  SanityImageHotspot,
} from "@/sanity.types";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";

interface Props {
  images?: Array<{
    asset?: {
      _ref: string;
      _type: "reference";
      _weak?: boolean;
      [internalGroqTypeReferenceTo]?: "sanity.imageAsset";
    };
    hotspot?: SanityImageHotspot;
    crop?: SanityImageCrop;
    _type: "image";
    _key: string;
  }>;
  isStock?: number;
}

const ImageView = ({ images = [], isStock }: Props) => {
  const [active, setActive] = React.useState(images[0]);

  if (!active) return null;

  return (
    <div className="w-full space-y-4 md:w-1/2">
      <AnimatePresence mode="wait">
        <motion.div
          key={active._key}
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.3 }}
          transition={{ duration: 0.25 }}
          className="group relative mx-auto aspect-square w-full overflow-hidden rounded-2xl border border-shop_border bg-white shadow-xs"
        >
          <Image
            src={urlFor(active).width(1000).height(1000).url()}
            alt="Product preview"
            width={700}
            height={700}
            priority
            className={`h-full w-full object-contain object-center p-4 transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              isStock === 0 ? "opacity-50 grayscale" : ""
            }`}
          />
        </motion.div>
      </AnimatePresence>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
          {images.map((image) => {
            const isSelected = active._key === image._key;
            return (
              <button
                key={image._key}
                type="button"
                onClick={() => setActive(image)}
                aria-label="Select product image"
                aria-pressed={isSelected}
                className={`aspect-square overflow-hidden rounded-xl border-2 bg-white p-1 hoverEffect ${
                  isSelected
                    ? "border-shop_dark_green shadow-sm"
                    : "border-shop_border opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={urlFor(image).width(300).height(300).url()}
                  alt={`Thumbnail ${image._key}`}
                  width={120}
                  height={120}
                  className="h-full w-full rounded-lg object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ImageView;
