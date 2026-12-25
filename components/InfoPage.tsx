import Container from "@/components/Container";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function InfoPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[60vh] bg-shop_cream py-8 md:py-14">
      <Container>
        <div className="mx-auto max-w-3xl space-y-5">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-shop_border bg-white px-4 text-base font-semibold text-shop_dark_green hover:border-shop_light_green hover:bg-shop_mint hoverEffect"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>

          <div className="rounded-3xl border border-shop_border bg-white p-6 shadow-xs sm:p-10">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-shop_light_green">
              Degan Check
            </p>
            <h1 className="text-3xl font-extrabold leading-tight text-shop_dark_green sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-lightColor">
              {description}
            </p>
            <div className="mt-8 space-y-7 text-base leading-relaxed text-darkColor">
              {children}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
