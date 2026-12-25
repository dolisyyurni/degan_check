import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Category } from "@/sanity.types";
import React from "react";
import { cn } from "@/lib/utils";

interface Props {
  categories: Category[];
  selectedCategory?: string | null;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string | null>>;
}

const CategoryList = ({
  categories,
  selectedCategory,
  setSelectedCategory,
}: Props) => {
  return (
    <div className="w-full rounded-2xl border border-shop_border bg-white p-5 shadow-xs">
      <h3 className="border-b border-shop_border pb-3 text-base font-bold text-shop_dark_green">
        Product Categories
      </h3>

      <RadioGroup
        value={selectedCategory || ""}
        onValueChange={(value) => setSelectedCategory(value)}
        className="mt-3 space-y-1.5"
      >
        {categories?.map((category) => {
          const slug = category?.slug?.current as string;
          const isSelected = selectedCategory === slug;
          return (
            <label
              key={category?._id}
              htmlFor={`cat-${slug}`}
              className={cn(
                "flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-base hoverEffect",
                isSelected
                  ? "bg-shop_mint font-bold text-shop_dark_green"
                  : "text-darkColor hover:bg-shop_cream"
              )}
            >
              <RadioGroupItem
                value={slug}
                id={`cat-${slug}`}
                className="h-5 w-5 border-shop_dark_green/40"
              />
              <Label
                htmlFor={`cat-${slug}`}
                className="flex-1 cursor-pointer text-base font-inherit"
              >
                {category?.title}
              </Label>
            </label>
          );
        })}
      </RadioGroup>

      {selectedCategory && (
        <button
          type="button"
          onClick={() => setSelectedCategory(null)}
          className="mt-3 text-sm font-bold text-shop_light_green underline underline-offset-4 hover:text-shop_dark_green hoverEffect"
        >
          Show all categories
        </button>
      )}
    </div>
  );
};

export default CategoryList;
