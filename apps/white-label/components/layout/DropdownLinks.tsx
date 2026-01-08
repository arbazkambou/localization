"use client";

import { dropdownLinks } from "@/constants/Links";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@workspace/ui/components/navigation-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";

function DropdownLinks() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  return (
    <NavigationMenu delayDuration={0}>
      <NavigationMenuList className="items-center gap-3 xl:flex 2xl:gap-4">
        {dropdownLinks.map((item, index) => (
          <NavigationMenuItem key={index}>
            <NavigationMenuTrigger
              onClick={(e) => e.preventDefault()}
              className={`flex items-center ${
                isHome ? "text-background" : "text-foreground"
              } rounded-pill border-none px-3 py-2 font-sans text-sm font-500 transition-all duration-200 hover:bg-primary! hover:text-primary-foreground! bg-transparent`}
            >
              {item.label}
            </NavigationMenuTrigger>
            <NavigationMenuContent
            //   forceMount={isMount}
            //   className={`${isMount ? "opacity-0" : "opacity-1"}`}
            >
              <ul className="flex w-[250px] flex-col p-3">
                {item.items.map((subItem, subIndex) => (
                  <NavigationMenuLink
                    className={`rounded-sm px-2 py-1.5 text-sm transition-all hover:bg-muted ${
                      subItem.href === pathname && "font-500 text-primary!"
                    }`}
                    asChild
                    key={subIndex}
                  >
                    <Link href={subItem.href} passHref>
                      {subItem.label}
                    </Link>
                  </NavigationMenuLink>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export default DropdownLinks;
