"use client";

import SpinnerMini from "@/components/shared/SpinnerMini";
import GoogleRecaptcha from "@workspace/core/components/GoogleRecaptcha";
import { useContactUs } from "@workspace/core/hooks/forms/useContactUs";
import { useContactUsFormSchema } from "@workspace/core/hooks/schemas/useContactUsFormSchema";
import { ContactUsFormInputs } from "@workspace/core/lib/zod/ContactUsFormSchema";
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
import { Textarea } from "@workspace/ui/components/textarea";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string;

function ContactUsForm() {
  const form = useContactUsFormSchema();

  const {
    isPostingData,
    isCaptchaVerified,
    handleRecaptchaChange,
    recaptchaToken,
    postContactUsDataApi,
  } = useContactUs();

  function onSubmit(values: ContactUsFormInputs) {
    if (!recaptchaToken) {
      toast.error("Please complete the recaptcha first.");
      return;
    }

    postContactUsDataApi(
      { ...values, "g-recaptcha-response": recaptchaToken },
      {
        onSuccess: () => {
          form.reset();
        },
      }
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-4 md:grid-cols-2 xl:gap-8">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <div className="relative">
                  <FormControl>
                    <Input {...field} placeholder="" />
                  </FormControl>
                  <FormLabel>Full Name</FormLabel>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <div className="relative">
                  <FormControl>
                    <Input {...field} placeholder="" disabled={isPostingData} />
                  </FormControl>
                  <FormLabel>Email</FormLabel>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <div className="relative">
                  <FormControl>
                    <Input {...field} placeholder="" disabled={isPostingData} />
                  </FormControl>
                  <FormLabel>Subject</FormLabel>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <div className="relative">
                  <FormControl>
                    <Input {...field} placeholder="" disabled={isPostingData} />
                  </FormControl>
                  <FormLabel>Phone Number</FormLabel>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem className="col-span-2">
                <div className="relative">
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder=""
                      rows={6}
                      disabled={isPostingData}
                    />
                  </FormControl>
                  <FormLabel className="text-sm font-400">Message</FormLabel>
                </div>

                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        {/* reCAPTCHA */}
        <div className="mt-4">
          <GoogleRecaptcha
            siteKey={RECAPTCHA_SITE_KEY}
            onChange={handleRecaptchaChange}
            className="mt-4"
          />
        </div>

        <Button
          type="submit"
          className="mt-4 w-full"
          disabled={!isCaptchaVerified || isPostingData}
        >
          {isPostingData ? <SpinnerMini /> : "Submit"}
        </Button>
      </form>
    </Form>
  );
}

export default ContactUsForm;
