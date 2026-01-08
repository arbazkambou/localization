import TogglePasswordButton from "@/components/ui/buttons/TogglePasswordButton";
import { usePasswordReset } from "@workspace/core/hooks/auth/usePasswordReset";
import { usePasswordResetFormSchema } from "@workspace/core/hooks/schemas/usePasswordResetFormSchema";
import { useTogglePassword } from "@workspace/core/hooks/ui/useTogglePassword";
import { PasswordResetFormInputs } from "@workspace/core/lib/zod/PasswordResetFormSchema";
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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@workspace/ui/components/input-otp";
import { Spinner } from "@workspace/ui/components/spinner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

function PasswordResetForm() {
  const { showPassword, togglePasswordVisibility } = useTogglePassword();

  const {
    resendOTP,
    isOTPSent,
    isOTPResending,
    isLoading,
    sendOTPApi,
    resetPasswordApi,
  } = usePasswordReset();

  const form = usePasswordResetFormSchema(isOTPSent);

  function onSubmit(values: PasswordResetFormInputs) {
    if (!isOTPSent)
      return sendOTPApi(values.email, {
        onSuccess: () => {
          form.resetField("otp");
        },
      });

    return resetPasswordApi(
      {
        email: values.email,
        password: values.password!,
        password_confirmation: values.confirmPassword!,
        token: values.otp!,
      },
      {
        onSuccess: () => {
          form.reset();
        },
      }
    );
  }

  return (
    <section className="container mx-auto flex flex-col gap-[1.3rem] xl:mt-5">
      <div className="flex items-center gap-3">
        <Link href={"/login"} className="transition-colors hover:text-primary">
          <ArrowLeft className="h-[24px] w-[24px]" />
        </Link>
        <h1 className="font-montserrat text-[1.5rem] font-500">
          Reset Password
        </h1>
      </div>

      <p className="text-body-sm">
        We will send you OTP to reset your password
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <div className="relative">
                  <FormControl>
                    <Input
                      placeholder=""
                      type="email"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormLabel>Email</FormLabel>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {isOTPSent && (
            <>
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="relative">
                      <FormControl>
                        <Input
                          placeholder=""
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormLabel>Password</FormLabel>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <div className="relative">
                      <FormControl>
                        <Input
                          placeholder=""
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormLabel>Confirm Password</FormLabel>

                      <TogglePasswordButton
                        showPassword={showPassword}
                        togglePasswordVisibility={togglePasswordVisibility}
                      />
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* OTP FIELD */}
              <div className="flex flex-col gap-1.5">
                <FormField
                  control={form.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem>
                      <label className="mb-[0.5rem] block text-sm text-muted-foreground">
                        Enter OTP that you’ve received on your email
                      </label>

                      <FormControl>
                        <InputOTP maxLength={4} {...field} disabled={isLoading}>
                          <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                          </InputOTPGroup>
                        </InputOTP>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="button"
                  onClick={() => resendOTP(form.getValues("email"))}
                  disabled={isLoading}
                  className="w-max"
                  size={"sm"}
                >
                  {isOTPResending ? <Spinner /> : "Resend OTP"}
                </Button>
              </div>
            </>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center"
          >
            {isLoading && !isOTPResending ? <Spinner /> : "Submit"}
          </Button>
        </form>
      </Form>
    </section>
  );
}

export default PasswordResetForm;
