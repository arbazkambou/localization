"use client";

import Logo from "@/components/layout/Logo";
import Navbar from "@/components/layout/Navbar";
import { usePathname } from "next/navigation";

function Header() {
  const pathname = usePathname();
  const path = pathname !== "/" ? pathname.replace(/\/$/, "") : pathname;

  const yellowBgRoutes = [
    "/destinations",
    "/regional",
    "/esim-global",
    "/about-us",
    "/contact-us",
    "/help-center",
    "/esim-compatible-devices",
    "/faq",
    "/terms-of-service",
    "/privacy-policy",
    "/refund-policy",
  ];
  const isBlogYellow = path === "/blog" || /^\/blog\/[^/]+$/.test(path);

  const hasYellowBg = yellowBgRoutes.includes(path) || isBlogYellow;

  const bgClass =
    pathname === "/"
      ? "bg-[#3a393a]"
      : hasYellowBg
        ? "bg-primary-lightest"
        : "bg-white";

  return (
    <header className={`w-full ${bgClass}`}>
      <div className="container flex items-center justify-between pt-9">
        <Logo />
        <Navbar />
      </div>
    </header>
  );
}

export default Header;
