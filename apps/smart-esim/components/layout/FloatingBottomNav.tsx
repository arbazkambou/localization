"use client";

import { useAuth } from "@workspace/core/hooks/auth/useAuth";
import { Cpu, Grid2X2Plus, Home, LucideProps, User } from "lucide-react";
import Link from "next/link";
import { ForwardRefExoticComponent, RefAttributes, useState } from "react";
import { SimCardIcon } from "../ui/icons/SimCardIcon";
import MobileNav from "./MobileNav";
import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function FloatingBottomNav() {
  const t = useTranslations("SharedUI.navLinks");
  const { isAuthenticated } = useAuth();
  const pathName = usePathname();
  const [showNav, setShowNav] = useState(false);

  type Base = {
    id: string;
    label: string;
    icon: ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
    >;
  };

  type LinkType = Base & {
    type: "link";
    href: string;
  };

  type ButtonType = Base & {
    type: "button";
    href?: never;
  };

  type Link = LinkType | ButtonType;

  const noAuthLinks: Link[] = [
    { id: "Home", label: t("home"), icon: Home, href: "/", type: "link" },
    {
      id: "Buy eSIM",
      label: t("buyEsim"),
      icon: SimCardIcon,
      href: "/esim/",
      type: "link",
    },
    {
      id: "Login",
      label: t("login"),
      icon: User,
      href: "/login/",
      type: "link",
    },
    { id: "More", label: t("more"), icon: Grid2X2Plus, type: "button" },
  ];

  const authLinks: Link[] = [
    { id: "Home", label: "Home", icon: Home, href: "/", type: "link" },
    {
      id: "Buy eSIM",
      label: t("buyEsim"),
      icon: SimCardIcon,
      href: "/esim/",
      type: "link",
    },
    {
      id: "eSIMs",
      label: t("myEsim"),
      icon: Cpu,
      href: "/my-esims/",
      type: "link",
    },
    { id: "More", label: t("more"), icon: Grid2X2Plus, type: "button" },
  ];

  const navLinks = isAuthenticated ? authLinks : noAuthLinks;

  return (
    <>
      <div className="container sm:container">
        <div className="fixed bottom-2 left-2 right-2 z-50 xs:left-4 xs:right-4 md:left-8 md:right-8 xl:hidden">
          <nav className="border-bottomNav/80 rounded-2xl border bg-bottomNav px-2 py-2 shadow-bottomNav backdrop-blur-[20px]">
            <div className="flex items-center justify-around">
              {navLinks.map((tab) => {
                const Icon = tab.icon;
                const isActive = pathName === tab.href;

                return tab.type === "button" ? (
                  <button
                    key={tab.id}
                    onClick={
                      tab.id === "More" ? () => setShowNav(true) : () => {}
                    }
                    className={`flex min-w-0 flex-1 flex-col items-center rounded-xl px-3 py-2 transition-all duration-300 ease-in-out hover:scale-105`}
                  >
                    <Icon
                      className={`mb-1 h-6 w-6 transition-all duration-300 ${isActive ? "text-primary" : "text-foreground-light/80"} hover:scale-110`}
                      strokeWidth={isActive ? 2 : 1.5}
                    />
                    <span
                      className={`text-xs font-medium transition-all duration-300 ${isActive ? "text-primary" : "text-foreground-light/80"} `}
                    >
                      {tab.label}
                    </span>
                  </button>
                ) : (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    className={`flex min-w-0 flex-1 flex-col items-center rounded-xl px-3 py-2 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95`}
                  >
                    <Icon
                      className={`mb-1 h-6 w-6 transition-all duration-300 ${isActive ? "text-primary" : "text-foreground-light/80"} hover:scale-110`}
                      strokeWidth={isActive ? 2 : 1.5}
                    />
                    <span
                      className={`text-xs font-medium transition-all duration-300 ${isActive ? "text-primary" : "text-foreground-light/80"} `}
                    >
                      {tab.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        <MobileNav showNav={showNav} setShowNav={setShowNav} />
      </div>
    </>
  );
}
