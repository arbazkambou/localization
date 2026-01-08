import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { ShoppingCart } from "lucide-react";
import { usePathname } from "next/navigation";

export default function CartQuantityButton() {
  const { totalCartQuantity, isCartDetailLoading, setShowCartDetail } =
    useCartActions();
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <Button
      className="relative rounded-pill border-0 px-3 py-2 font-sans text-sm font-500 shadow-none transition-all duration-200 hover:bg-primary hover:text-background bg-transparent"
      size="sm"
      variant="outline"
      onClick={() => setShowCartDetail(true)}
    >
      {isCartDetailLoading ? (
        <Skeleton className="h-6 w-6 rounded-full" />
      ) : (
        <>
          <ShoppingCart
            size={20}
            color={isHome ? "white" : "black"}
            className="shrink-0"
          />
          <Badge className="absolute -top-2 right-[5px] flex h-4 w-4 items-center justify-center rounded-[50%] text-[10px]">
            {totalCartQuantity}
          </Badge>
        </>
      )}
    </Button>
  );
}
