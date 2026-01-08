"use client";

import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { CartItemsListSkelton } from "./CartItemsListSkelton";
import { ShoppingCart } from "lucide-react";
import CartItem from "./CartItem";

function CartItemsList() {
  const { totalCartItems, isCartDetailLoading } = useCartActions();

  return (
    <section>
      <div className="flex gap-4 py-4 px-2   items-center">
        <ShoppingCart size={28} />
        <p className="text-[25px] font-500">Order Summary</p>
      </div>
      {isCartDetailLoading ? (
        <CartItemsListSkelton />
      ) : (
        <div className="flex flex-col gap-3">
          {totalCartItems.map((item, index) => (
            <CartItem cartItem={item} key={index} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CartItemsList;
