import authHero from "@/assets/images/authHero.png";
import chat from "@/assets/images/bubbleChat.png";
import ContactUsForm from "@/components/features/support/ContactUsForm";
import Accordions from "@/components/ui/accordion/Accordions";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import FAQSection from "@/components/ui/sections/FAQsSection";
import { contactUs } from "@/constants/AccordionData";
import { seoData } from "@/lib/seo/seoConfig";
import { Card } from "@workspace/ui/components/card";
import { BriefcaseBusiness } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.contactUs;
}

function Page() {
  return (
    <>
      <CountryRegionsHero
        heading={<>Contact Our Team</>}
        description="eSIM - Fast and Affordable mode of Connectivity"
      />
      <section className="container mt-16">
        <div className="mx-4 grid gap-10 xl:grid-cols-1">
          {/* <Card className="rounded-[0.9375rem] px-[2.75rem] py-[1.88rem] shadow-md transition-all hover:scale-105 hover:border hover:border-primary">
            <Link
              href={
                "https://api.whatsapp.com/send/?phone=14437462273&text&type=phone_number&app_absent=0"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-[3.25rem] sm:flex-row sm:items-center"
            >
              <div className="relative h-[92px] w-[92px] shrink-0">
                <Image
                  src={whatsapp}
                  quality={75}
                  fill
                  sizes="auto"
                  alt="contact us on whatsapp"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-montserrat text-[1.5625rem] font-600 text-foreground-light">
                  +1 (443) 746 – 2273
                </p>
                <p className="text-[1.125rem] text-muted-foreground">
                  24/7 Online Support
                </p>
              </div>
            </Link>
          </Card> */}

          <Card className="smitems-center flex flex-col gap-[3.25rem] rounded-[0.9375rem] px-[2.75rem] py-[1.88rem] shadow-md transition-all hover:scale-105 hover:border hover:border-primary md:flex-row">
            <Link
              href={"https://tawk.to/chat/67fe4ba19fa5f0190d08fbdf/1iosles65"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col gap-[3.25rem] sm:flex-row sm:items-center"
            >
              <div className="relative h-[92px] w-[92px] shrink-0">
                <Image
                  src={chat}
                  quality={75}
                  fill
                  sizes="auto"
                  alt="contact us on whatsapp"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-base font-600 text-muted-foreground">
                  Live Chat
                </p>
                <p className="font-montserrat text-[1.5625rem] font-600 text-foreground-light">
                  Start buying with Yaalo that can provide everything
                </p>
                <p className="text-[1.125rem] text-muted-foreground">
                  24/7 Online Support
                </p>
              </div>
            </Link>
          </Card>
        </div>
      </section>

      <section className="container mt-16">
        <div className="rounded-[0.9375rem] bg-primary p-[1.62rem] text-background/90">
          <Link
            className="flex items-center justify-center gap-2"
            href={"mailto:support@yaalo.com"}
            target="_blank"
          >
            <BriefcaseBusiness className="h-[19px] w-[19px]" />
            <p className="text-[0.92rem] underline-offset-2 transition-all hover:underline md:text-lg">
              For Business: sales@yaalo.com
            </p>
          </Link>
        </div>
      </section>
      <section className="container mt-16 grid gap-14 xl:grid-cols-2">
        <div className=" -mt-2 hidden transition-all hover:scale-105 hover:text-opacity-95 xl:block">
          <Image src={authHero} alt="contact us" quality={75} />
        </div>
        <div>
          <ContactUsForm />
          <p className="mt-4 text-[1.125rem] text-muted-foreground">
            We look forward to hearing from you and helping resolve any problems
            or questions you may have.
          </p>
        </div>
      </section>
      <FAQSection title="Frequently asked questions">
        <Accordions accordions={contactUs} />
      </FAQSection>
    </>
  );
}

export default Page;
