"use client";

import CheckoutDetail from "@/components/purchase/CheckoutDetail";
import UserBalance from "@/components/purchase/UserBalance";
import FooterLink from "@/components/ui/links/FooterLink";
import { CheckoutPageSkelton } from "@/components/ui/skeltons/CheckoutPageSkelton";
import { useAuth } from "@workspace/core/hooks/auth/useAuth";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { Card } from "@workspace/ui/components/card";

function CheckoutPage() {
  const { isCartDetailLoading, totalCartQuantity } = useCartActions();
  const { isAuthLoading, isAuthenticated } = useAuth();

  if (isCartDetailLoading || isAuthLoading) return <CheckoutPageSkelton />;

  if (totalCartQuantity === 0)
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Card className="ms-6 mt-4 flex flex-col gap-2 rounded-pill p-5 px-10">
          <h2 className="text-lg font-semibold">Your cart is empty</h2>
          <p className="mt-2 text-sm">
            You haven't added any eSIM packages yet. Start exploring our plans
            to get connected!
          </p>

          <FooterLink
            href={"/destinations/"}
            className="text-primary underline underline-offset-4"
          >
            Browse our eSIM Packages
          </FooterLink>
        </Card>
      </div>
    );

  return (
    <section className="container">
      <div className={`mt-16  }`}>
        {isAuthenticated && (
          <div className={`flex flex-col w-full gap-5 md:flex-row`}>
            <UserBalance />
            {/* <DiscountTimer /> */}
          </div>
        )}
        <CheckoutDetail />
      </div>
    </section>
  );
}

export default CheckoutPage;
