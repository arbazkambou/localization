import { authLinks, nonAuthLinks } from "@/constants/Links";
import { useAuth } from "@workspace/core/hooks/auth/useAuth";
import { cn } from "@workspace/ui/lib/utils";
import { User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavSkelton from "@/components/ui/skeltons/NavSkelton";

function AuthLinks() {
  const { isAuthLoading, isAuthenticated, logOut } = useAuth();
  const pathname = usePathname();

  const baseClasses =
    "flex items-center gap-2 rounded-pill bg-muted px-3 py-2 font-sans text-sm font-500 transition-all duration-200 hover:bg-primary hover:text-background";

  if (isAuthLoading) return <NavSkelton />;

  if (isAuthenticated)
    return authLinks.map((item, index) => (
      <Link
        key={index}
        href={item.href}
        className={cn(
          baseClasses,
          `${item.href === pathname ? "bg-primary text-primary-foreground" : ""} ${item.label === "Logout" ? " hover:bg-destructive hover:text-primary-foreground" : ""}`
        )}
        onClick={item.label === "Logout" ? logOut : undefined}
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
