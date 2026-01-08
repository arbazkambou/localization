"use client";

import Logo from "@/components/layout/Logo";
import Navbar from "@/components/layout/Navbar";
import { usePathname } from "@/i18n/navigation";
import { Locale } from "next-intl";

type HeaderProps = {
  locale: Locale;
};

function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const path = pathname !== "/" ? pathname.replace(/\/$/, "") : pathname;
  const blueBgRoutes = [
    "/esim",
    "/regional",
    "/global",
    "/about-us",
    "/contact-us",
    "/help-center",
    "/esim-compatible",
    "/faqs",
    "/refund-policy",
    "/privacy-policy",
    "/terms",
    "/blog",
  ];

  const isBlogBlue = path === "/blog" || /^\/blog\/[^/]+$/.test(path);

  const hasBlueBg = blueBgRoutes.includes(path) || isBlogBlue;

  const bgClass =
    pathname === "/"
      ? "bg-secondary-green/10"
      : hasBlueBg
        ? "bg-primary-lightest"
        : "bg-white";

  return (
    <header className={`w-full ${bgClass}`}>
      <div className="container flex items-center justify-between pt-9">
        <Logo />
        <Navbar locale={locale} />
      </div>
    </header>
  );
}

export default Header;
