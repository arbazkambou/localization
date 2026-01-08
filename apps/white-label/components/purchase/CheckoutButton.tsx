import SpinnerMini from "@/components/shared/SpinnerMini";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { usePromoCodeActions } from "@workspace/core/hooks/purchase/usePromoCodeActions";
import { usePurchasePackages } from "@workspace/core/hooks/purchase/usePurchasePackages";
import { Button } from "@workspace/ui/components/button";
import { Lock } from "lucide-react";

type PropsType = {
  amountDeductFromCard: number;
};

function CheckoutButton({ amountDeductFromCard }: PropsType) {
  const { mutate: purchasePackagesApi, isPending: isPurchasing } =
    usePurchasePackages();
  const { promoCodeData } = usePromoCodeActions();
  const { totalCartItems } = useCartActions();

  function handleClick() {
    let redirect_url = "";
    if (typeof window !== undefined) {
      redirect_url = `${window.location.origin}/sim-buy-thank-you/`;
    }

    purchasePackagesApi({
      cartItems: totalCartItems,
      redirect_url,
      promo_code: promoCodeData ? promoCodeData.promo_code : null,
      email: "",
    });
  }

  return (
    <Button
      className={`group flex py-[18px] mt-2 rounded-4xl w-full items-center gap-3 text-sm bg-foreground text-primary-foreground hover:bg-foreground/80 cursor-pointer`}
      disabled={isPurchasing}
      onClick={handleClick}
    >
      {isPurchasing ? (
        <SpinnerMini />
      ) : (
        <>
          <Lock size={20} />
          {amountDeductFromCard === 0
            ? "Purchase Now"
            : "Go to Secure Checkout"}
        </>
      )}
    </Button>
  );
}

export default CheckoutButton;
