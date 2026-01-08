import { navLinks } from "@/constants/Links";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const theme = "light";
  const baseLinkClasses = `rounded-pill px-3 py-2 font-sans text-sm font-500 transition-all`;
  const linkColorClasses = isHome
    ? "text-white hover:bg-primary hover:text-background"
    : theme === "light"
      ? "text-black hover:bg-primary hover:text-background"
      : "text-black hover:bg-primary hover:text-background";

  return (
    <>
      {navLinks.map((item: any, index: number) => (
        <Link
          href={item.href}
          key={index}
          className={`${baseLinkClasses} ${linkColorClasses} ${
            pathname === item.href && "bg-primary text-background"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}
