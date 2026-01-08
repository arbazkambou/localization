import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function NavLinks() {
  const t = useTranslations("SharedUI.navLinks");
  const navLinks = [
    {
      label: t("buyEsim"),
      href: "/esim/",
    },
    {
      label: t("aboutUs"),
      href: "/about-us/",
    },
    {
      label: t("contactInfo"),
      href: "/contact-us/",
    },
  ];
  const pathname = usePathname();
  const isHome = pathname === "/";
  const theme = "light";
  const baseLinkClasses = `rounded-pill px-3 py-2 font-sans text-sm font-500 transition-all`;
  const linkColorClasses = isHome
    ? "text-foreground hover:bg-primary hover:text-background"
    : theme === "light"
      ? "text-black hover:bg-primary hover:text-background"
      : "text-background hover:bg-primary hover:text-background";

  return (
    <>
      {navLinks.map((item: any, index: number) => (
        <Link
          href={item.href}
          key={index}
          className={`${baseLinkClasses} ${linkColorClasses} ${
            pathname === item.href && "bg-primary text-background!"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}
