import GetCountriesWithStartingPrice from "@/components/data-fetching/GetCountriesWithStartingPrice";
import CountryRegionNavigation from "@/components/features/packages/CountryRegionNavigation";
import EmailReceive from "@/components/presentational/EmailReceive";
import Accordions from "@/components/ui/accordion/Accordions";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import PageTextCard from "@/components/ui/cards/PageTextCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import AppInstall from "@/components/ui/sections/AppInstall";
import FAQSection from "@/components/ui/sections/FAQsSection";
import StartingPriceSkelton from "@/components/ui/skeltons/StartingPriceSkelton";
import { esimAccordionsData } from "@/constants/AccordionData";
import { esimPageFeatureData, schemaMarkup } from "@/constants/UIData";
import { seoData } from "@/lib/seo/seoConfig";
import { Card } from "@workspace/ui/components/card";
import { Metadata } from "next";
import { Suspense } from "react";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.esim;
}

function Page() {
  const cardsData = [
    {
      title: "Why Yaalo eSIM for Connectivity?",
      paras: [
        "The answer is Convenience with a better connectivity approach. When you travel, you are already managing many things, and buying a physical SIM makes it worse.",
        "With Yaalo eSIM, you are relieved. You buy it online, scan the QR code, and you’re ready in minutes, with the best 4G or 5G signal wherever you land. ",
        "And because it’s 100% digital, there’s no roaming bill shock, no lost SIMs, no extra hassle. Just instant internet, clear pricing, and the freedom to move the way you want.",
      ],
    },
    {
      title: "As the eSIM provider, where does Yaalo stand?",
      paras: [
        "Value for money is the most important thing for everyone, and Yaalo fulfils that. One quick scan and you’re online in 200+ destinations, paying local rates instead of tourist premiums. No roaming traps or passports for verification or scams to face. Just fast, reliable data, with hotspot sharing allowed.",
        "The range of eSIM plans includes fixed and unlimited data plans worldwide, or data + voice + SMS eSIMs in selected countries. All prepaid, transparent, and live within minutes. Yaalo strictly follows a pay-as-you-go policy that maintains its standards among international travel communities.",
      ],
    },
  ];

  const dataOnlyLinks: {
    label: string;
    href: string;
    iconKey: "local" | "regional" | "global";
  }[] = [
    {
      label: "Local",
      href: "/destinations/",
      iconKey: "local",
    },
    {
      label: "Regional",
      href: "/regional/",
      iconKey: "regional",
    },
    {
      label: "Global",
      href: "/esim-global/",
      iconKey: "global",
    },
  ];

  return (
    <>
      {/* script to add sceham org from api  */}
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaMarkup),
        }}
        type="application/ld+json"
      />
      {/* hero section */}
      <CountryRegionsHero
        heading={
          <>
            Roam the World With Yaalo - Seamless{" "}
            <span className="mt-2 inline xl:block">
              {" "}
              Connectivity Worldwide!
            </span>
          </>
        }
        description="Buying an eSIM online was never that easy before"
      />
      {/* Local, Regional and Global pages links for data only and data voice packages */}
      <CountryRegionNavigation tabsLinks={dataOnlyLinks} />
      {/* countries packages section with starting price */}
      <section className="container mt-16">
        <h2 className="mb-16 text-center font-montserrat text-h2-base font-600 leading-normal md:text-h2-base xl:text-start  xl:text-h2-xl">
          Explore Yaalo eSIMs Data for 200+ Destinations
        </h2>
        <Suspense fallback={<StartingPriceSkelton />}>
          <GetCountriesWithStartingPrice />
        </Suspense>
      </section>
      {/* Page text  */}
      <section className="container mt-16 flex flex-col gap-10">
        {cardsData.map((item, index) => (
          <PageTextCard cardData={item} key={index} />
        ))}
      </section>
      {/* Advantages text  */}
      <section className="container mt-10">
        <Card className="flex flex-col gap-6 px-[2.62rem] py-[2.31rem] shadow-md">
          <h2 className="font-montserrat text-h2-base font-600 text-primary">
            Why Choose Yaalo eSIM?{" "}
          </h2>

          <p className="text-body-base opacity-80 xl:text-body-md">
            The answer is simple because Yaalo is keen to deliver. Yaalo cares
            for every globetrotter, digital nomad, student, worker, or business
            lad. The following traits will make your mind:
          </p>
        </Card>
        <div className="mt-16 grid gap-x-[4rem] gap-y-[4rem] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {esimPageFeatureData.map((item, index) => (
            <AdvantagesCard key={index} cardData={item} index={index} />
          ))}
        </div>
      </section>
      <EmailReceive countryName={"any country"} />
      <FAQSection title="Frequently asked questions">
        <Accordions accordions={esimAccordionsData} />
      </FAQSection>

      <AppInstall />
    </>
  );
}

export default Page;
