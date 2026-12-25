import Link from "next/link";
import Container from "./Container";
import FooterTop from "./FooterTop";
import Logo from "./Logo";
import SocialMedia from "./SocialMedia";
import { SubText, SubTitle } from "./ui/text";
import { quickLinksData, categoriesData } from "@/constants/data";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="mt-8 border-t border-shop_border bg-white">
      <Container>
        <FooterTop />
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <SubText>
              Fresh exotic coconut water and tropical treats straight from Lampung to your home.
            </SubText>
            <SocialMedia />
          </div>

          <div>
            <SubTitle className="text-shop_dark_green">Quick Links</SubTitle>
            <ul className="mt-4 space-y-2.5">
              {quickLinksData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={item.link}
                    className="inline-flex py-1 text-base font-medium text-lightColor hover:text-shop_dark_green hover:underline underline-offset-4 hoverEffect"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SubTitle className="text-shop_dark_green">Categories</SubTitle>
            <ul className="mt-4 space-y-2.5">
              {categoriesData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={`/category/${item.link}`}
                    className="inline-flex py-1 text-base font-medium text-lightColor hover:text-shop_dark_green hover:underline underline-offset-4 hoverEffect"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <SubTitle className="text-shop_dark_green">Newsletter</SubTitle>
            <SubText>
              Get news on fresh stock, seasonal promos, and special offers.
            </SubText>
            <form className="space-y-3">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                placeholder="Enter your email"
                type="email"
                required
                className="h-12 w-full rounded-xl border border-input bg-shop_cream px-4 text-base text-darkColor placeholder:text-shop_lighter_text focus:border-shop_light_green focus:bg-white focus:outline-none focus:ring-2 focus:ring-shop_light_green/30"
              />
              <Button type="submit" className="w-full" size="lg">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-shop_border py-6 text-center text-sm sm:text-base text-lightColor sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <strong className="font-bold text-shop_dark_green">
              Degan Check
            </strong>
            . All rights reserved.
          </p>
          <p className="text-shop_light_text">
            Made with fresh coconuts in Lampung, Indonesia.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;