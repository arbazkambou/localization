import { footerLinksData } from "@/constants/UIData";
import Image from "next/image";
import SocialsButtons from "../ui/buttons/SocialsButtons";
import FooterLink from "../ui/links/FooterLink";
import CopyrightText from "./CopyrightText";
import { Suspense } from "react";
import Logo from "./Logo";
import { getTranslations } from "next-intl/server";

async function Footer() {
  const t = await getTranslations("SharedUI.footerLinks");
  const policyLinks = [
    {
      label: t("terms"),
      href: "/terms",
    },
    {
      label: t("privacyPolicy"),
      href: "/privacy-policy",
    },
    {
      label: t("refundPolicy"),
      href: "/refund-policy",
    },
  ];
  const pageLinks = [
    {
      label: t("home"),
      href: "/",
    },
    {
      label: t("aboutUs"),
      href: "/about-us",
    },
    {
      label: t("buyEsim"),
      href: "/esim",
    },

    {
      label: t("blog"),
      href: "/blog",
    },
  ];

  const otherLinks = [
    {
      label: t("esimCompatible"),
      href: "/esim-compatible/",
    },
    {
      label: t("faqs"),
      href: "/faqs/",
    },
    // {
    //   label: "Help Center",
    //   href: "/help-center/",
    // },
    // {
    //   label: "Redeem eSIM",
    //   href: "/redeem/",
    // },

    // {
    //   label: "What is an eSIM",
    //   href: "/blog/info/what-is-esim/",
    // },
  ];
  const {
    paymentMethods,
    popularDestinationsLinks,
    socialLinks,
    supportLinks,
  } = footerLinksData;
  return (
    <footer className="container mt-16 border-t-2 bg-background pt-8">
      <div className="grid grid-cols-6 gap-6 md:grid-cols-6 md:gap-0 xl:grid-cols-9">
        <div className="col-span-6 md:col-span-6 xl:col-span-3">
          <div className="group flex flex-col gap-9">
            <Logo />
            <div className="flex flex-col gap-3">
              <p className="mb-2 text-body-sm text-muted-foreground">
                {t("contactInfo")}
              </p>

              {supportLinks.map((item, index) => (
                <FooterLink
                  key={index}
                  href={item.href}
                  rel="noopener noreferrer"
                  className="items-start"
                >
                  {item.children}
                </FooterLink>
              ))}
            </div>
            <div className="flex items-center gap-10">
              {socialLinks.map((item, index) => (
                <FooterLink
                  href={item.href}
                  key={index}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.children}
                </FooterLink>
              ))}
            </div>
            <div>
              <SocialsButtons />
            </div>
          </div>
        </div>
        <div className="col-span-3 mt-8 md:col-span-2 xl:col-span-2 xl:mt-0">
          <p className="text-base text-muted-foreground">
            {t("popularDestinations")}
          </p>
          <div className="mt-5 flex-col gap-4">
            {popularDestinationsLinks.map((item, index) => (
              <FooterLink href={item.href} key={index}>
                {item.label}
              </FooterLink>
            ))}
          </div>
        </div>
        <div className="col-span-3 mt-8 md:col-span-2 xl:col-span-2 xl:mt-0">
          <p className="text-base text-muted-foreground">{t("links")}</p>
          <div className="mt-5 flex-col gap-4">
            {pageLinks.map((item, index) => (
              <FooterLink href={item.href} key={index}>
                {item.label}
              </FooterLink>
            ))}
          </div>
        </div>

        <div className="col-span-6 mt-8 md:col-span-2 xl:col-span-2 xl:mt-0">
          <p className="text-base text-muted-foreground">{t("support")}</p>
          <div className="mt-5 flex-col gap-4">
            {otherLinks.map((item, index) => (
              <FooterLink href={item.href} key={index}>
                {item.label}
              </FooterLink>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-24 mt-5 flex flex-col gap-y-10 md:mb-10 md:mt-10 xl:grid xl:grid-cols-3">
        <Suspense>
          <CopyrightText />
        </Suspense>

        <div className="hidden items-center gap-6 xl:flex">
          {paymentMethods.map((item, index) => (
            <Image
              src={item.imgSrc}
              height={30}
              width={35}
              alt={item.name}
              key={index}
              sizes="auto"
            />
          ))}
        </div>
        <div className="flex items-center justify-between gap-6">
          {policyLinks.map((item, index) => (
            <FooterLink key={index} href={item.href} className="text-sm">
              {item.label}
            </FooterLink>
          ))}
          {/* <DarkModeToggle /> */}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
