"use client";

import { useAuth } from "@workspace/core/hooks/auth/useAuth";
import { useLogin } from "@workspace/core/hooks/auth/useLogin";
import { useCartActions } from "@workspace/core/hooks/cart/useCartActions";
import { usePromoCodeActions } from "@workspace/core/hooks/purchase/usePromoCodeActions";
import { usePurchasePackages } from "@workspace/core/hooks/purchase/usePurchasePackages";
import { usePurchaseAsGuestFormSchema } from "@workspace/core/hooks/schemas/usePurchaseAsGuestFormSchema";
import { useTogglePassword } from "@workspace/core/hooks/ui/useTogglePassword";
import { PurchaseAsGuestInputs } from "@workspace/core/lib/zod/purchaseAsGuestFormSchema";
import { Button } from "@workspace/ui/components/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { ArrowUpLeft, Eye, EyeOff } from "lucide-react";
import SpinnerMini from "@/components/shared/SpinnerMini";
import FooterLink from "@/components/ui/links/FooterLink";
import SocialLogins from "@/components/auth/SocialLogins";
import { Card } from "@workspace/ui/components/card";
import PaymentMethods from "./PaymentMethods";

function PayAsGuest() {
  const { isAuthLoading, isAuthenticated } = useAuth();
  const { loginWithEmailAndPasswordApi, isEmailAndPasswordLoggingIn } =
    useLogin();
  const { promoCodeData } = usePromoCodeActions();
  const { totalCartItems } = useCartActions();
  const { showPassword, togglePasswordVisibility } = useTogglePassword();
  const {
    isUserExist,
    isPending: isPurchasingAsGuest,
    mutate: purchaseAsGuestApi,
  } = usePurchasePackages();
  const form = usePurchaseAsGuestFormSchema(isUserExist);

  const isNotAuthenticated = !isAuthLoading && !isAuthenticated;

  function onSubmit(value: PurchaseAsGuestInputs) {
    if (isUserExist) {
      loginWithEmailAndPasswordApi(
        {
          email: value.email,
          password: value.password!,
        },
        {
          onSuccess: () => {
            toast.success("Login Successfully!");
            window.location.href = "/cart";
          },
        }
      );

      return;
    }

    let redirect_url = "";
    if (typeof window !== undefined) {
      redirect_url = `${window.location.origin}/sim-buy-thank-you/`;
    }
    purchaseAsGuestApi({
      promo_code: promoCodeData ? promoCodeData.promo_code : null,
      cartItems: totalCartItems,
      redirect_url,
      email: value.email,
    });
  }
  return (
    <>
      <div
        className={`flex w-full  items-center justify-center xl:justify-end ${isNotAuthenticated && "!order-2"} xl:!order-1`}
      >
        <div className="flex w-full flex-col gap-[25px] xl:max-w-[700px]">
          <div className="bg-muted p-8 rounded-lg mt-[21px]">
            <p className="text-[36px] text-center font-500 mb-4">
              {isUserExist ? "Log In as User" : "Log In as Guest"}
            </p>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex  w-full flex-col gap-[25px] "
              >
                {/* name input  */}
                {!isUserExist && (
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <div className="relative">
                          <FormControl>
                            <Input
                              placeholder=""
                              {...field}
                              disabled={
                                isPurchasingAsGuest ||
                                isEmailAndPasswordLoggingIn
                              }
                            />
                          </FormControl>
                          <FormLabel>Full Name</FormLabel>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {/* email input  */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <div className="relative">
                        <FormControl>
                          <Input
                            placeholder=""
                            {...field}
                            disabled={
                              isPurchasingAsGuest || isEmailAndPasswordLoggingIn
                            }
                          />
                        </FormControl>
                        <FormLabel>Email</FormLabel>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* password input  */}
                {isUserExist && (
                  <>
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <>
                          <FormItem>
                            <div className="relative">
                              <FormControl>
                                <Input
                                  placeholder=""
                                  type={showPassword ? "text" : "password"}
                                  {...field}
                                  disabled={
                                    isPurchasingAsGuest ||
                                    isEmailAndPasswordLoggingIn
                                  }
                                />
                              </FormControl>
                              <FormLabel>Password</FormLabel>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute right-0 top-0 h-full px-3 py-1.5 text-muted-foreground hover:bg-transparent hover:text-muted-foreground"
                                onClick={togglePasswordVisibility}
                                disabled={isEmailAndPasswordLoggingIn}
                              >
                                {showPassword ? (
                                  <EyeOff className="h-6 w-6" />
                                ) : (
                                  <Eye className="h-6 w-6" />
                                )}
                                <span className="sr-only">
                                  {showPassword
                                    ? "Hide password"
                                    : "Show password"}
                                </span>
                              </Button>
                            </div>
                            <FormMessage />
                          </FormItem>
                        </>
                      )}
                    />

                    <FooterLink
                      href={"/password/reset"}
                      className="-mt-4 ms-2 text-sm text-primary"
                    >
                      Forgot password?
                    </FooterLink>
                  </>
                )}

                <Button
                  className={`group cursor-pointer  flex items-center gap-3 text-sm bg-foreground text-background hover:bg-foreground/80`}
                  type="submit"
                  disabled={isPurchasingAsGuest || isEmailAndPasswordLoggingIn}
                >
                  {isPurchasingAsGuest || isEmailAndPasswordLoggingIn ? (
                    <SpinnerMini />
                  ) : (
                    <>
                      <ArrowUpLeft
                        className="transition group-hover:rotate-90 "
                        size={20}
                      />
                      {isUserExist ? "Login" : " Continue as Guest"}
                    </>
                  )}
                </Button>
              </form>
            </Form>
            <div className="relative text-center py-4 text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
              <span className="relative z-10 bg-muted px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
            <SocialLogins
              // isGuestPurchase={true}
              callBackUrl="/cart"
            />
          </div>

          {!isUserExist && (
            <>
              {/* terms and conditions  */}
              <p className="text-[16px] leading-normal font-400">
                By clicking 'Continue as Guest' you agree to our{" "}
                <FooterLink
                  href={"/terms"}
                  className="inline text-primary underline underline-offset-2"
                >
                  Terms of Use
                </FooterLink>{" "}
                and{" "}
                <FooterLink
                  href={"/privacy-policy"}
                  className="inline text-primary underline underline-offset-2"
                >
                  Privacy Policy
                </FooterLink>{" "}
                and will be redirected to Stripe for secure payment.
              </p>
            </>
          )}
          <Card className="flex w-full flex-col rounded-[15px] border px-1 py-5 sm:p-5">
            <PaymentMethods />
          </Card>
        </div>
      </div>
      {/* Redirection options  */}
    </>
  );
}

export default PayAsGuest;
