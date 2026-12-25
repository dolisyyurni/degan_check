import { Camera, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import React from "react";

interface Props {
  className?: string;
  iconClassName?: string;
  tooltipClassName?: string;
}

const socialLink = [
  {
    title: "Instagram",
    href: "https://www.instagram.com/degan_check",
    icon: <Camera className="h-5 w-5" />,
  },
  {
    title: "Location",
    href: "https://maps.app.goo.gl/cjwVDDoSftQWMoqA7",
    icon: <MapPin className="h-5 w-5" />,
  },
];

const SocialMedia = ({ className, iconClassName, tooltipClassName }: Props) => {
  return (
    <TooltipProvider>
      <div className={cn("flex flex-wrap items-center gap-3", className)}>
        {socialLink?.map((item) => (
          <Tooltip key={item.title}>
            <TooltipTrigger asChild>
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href={item.href}
                aria-label={item.title}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-xl border border-shop_border bg-white px-3.5 text-sm font-semibold text-darkColor hover:border-shop_dark_green hover:bg-shop_dark_green hover:text-white hoverEffect",
                  iconClassName
                )}
              >
                {item.icon}
                <span>{item.title}</span>
              </Link>
            </TooltipTrigger>

            <TooltipContent
              className={cn(
                "bg-darkColor text-white font-semibold",
                tooltipClassName
              )}
            >
              Open {item.title}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default SocialMedia;