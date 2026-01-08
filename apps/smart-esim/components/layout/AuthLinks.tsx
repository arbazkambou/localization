import { useAuth } from "@workspace/core/hooks/auth/useAuth";
import { cn } from "@workspace/ui/lib/utils";
import { Cpu, LogOut, User, Wallet } from "lucide-react";
import { Link } from "@/i18n/navigation";
import NavSkelton from "@/components/ui/skeltons/NavSkelton";
import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

function AuthLinks() {
  const t = useTranslations("SharedUI.navLinks");
  const { isAuthLoading, isAuthenticated, logOut } = useAuth();
  const pathname = usePathname();

  const nonAuthLinks = [{ key: "login", label: t("login"), href: "/login/" }];

  const authLinks = [
    {
      key: "wallet",
      label: t("wallet"),
      svg: <Wallet size={20} />,
      href: "/refill/",
    },
    {
      key: "esim",
      label: t("esim"),
      svg: <Cpu size={20} />,
      href: "/my-esims/",
    },
    {
      key: "logout",
      label: t("logout"),
      svg: <LogOut size={20} />,
      href: pathname,
    }, // stay on same page
  ];

  const baseClasses =
    "flex items-center gap-2 rounded-pill bg-foreground/10 px-3 py-2 font-sans text-sm font-500 transition-all duration-200 hover:bg-primary hover:text-background";

  if (isAuthLoading) return <NavSkelton />;

  if (isAuthenticated)
    return authLinks.map((item, index) => (
      <Link
        key={index}
        href={item.href}
        className={cn(
          baseClasses,
          `${item.href === pathname ? "bg-primary text-primary-foreground" : ""} ${item.label === t("logout") ? " hover:bg-destructive hover:text-primary-foreground" : ""}`
        )}
        onClick={(e) => {
          if (item.key !== "logout") return;
          e.preventDefault();
          logOut();
        }}
      >
        {item.svg}
        {item.label}
      </Link>
    ));

  return nonAuthLinks.map((item, index) => (
    <Link key={index} href={item.href} className={baseClasses}>
      <User size={16} />
      {item.label}
    </Link>
  ));
}

export default AuthLinks;
