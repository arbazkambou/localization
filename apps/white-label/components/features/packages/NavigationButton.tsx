// "use client";
// import { Button } from "@workspace/ui/components/button";
// import { usePathname } from "next/navigation";

// interface PropsType {
//   item: {
//     href: string;
//     label: string;
//     icon: React.ComponentType<{ size?: number }>;
//   };
// }
// function NavigationButton({ item }: PropsType) {
//   const pathName = usePathname();
//   return (
//     <Button
//       variant={"secondary"}
//       className={`rounded-lg border border-muted ${pathName === item.href ? "bg-primary-lightest" : ""} text-sm font-400 hover:bg-primary hover:text-background cursor-pointer`}
//     >
//      {item.icon && <item.icon size={20} />} {item.label}
//     </Button>
//   );
// }

// export default NavigationButton;

"use client";

import { Button } from "@workspace/ui/components/button";
import { usePathname } from "next/navigation";
import { MapPinned, Map, Earth } from "lucide-react";
import React from "react";

type IconKey = "local" | "regional" | "global";

const iconMap: Record<IconKey, React.ComponentType<{ size?: number }>> = {
  local: MapPinned,
  regional: Map,
  global: Earth,
};

interface PropsType {
  item: {
    href: string;
    label: string;
    iconKey: IconKey;
  };
}

function NavigationButton({ item }: PropsType) {
  const pathName = usePathname();
  const Icon = iconMap[item.iconKey];
  const isActive = pathName === item.href;

  return (
    <Button
      variant="secondary"
      className={`rounded-lg border border-muted flex items-center gap-2
        ${isActive ? "bg-primary text-background" : ""}
        text-sm font-400 hover:bg-primary hover:text-background cursor-pointer`}
    >
      {Icon && <Icon size={20} />}
      {item.label}
    </Button>
  );
}

export default NavigationButton;
