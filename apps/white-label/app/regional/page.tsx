import CountryRegionNavigation from "@/components/features/packages/CountryRegionNavigation";
import RegionsWithDataOnly from "@/components/features/packages/RegionsWithDataOnly";
import EmailReceive from "@/components/presentational/EmailReceive";
import WhyRegionalEsim from "@/components/presentational/WhyRegionalEsim";
import Accordions from "@/components/ui/accordion/Accordions";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import FAQSection from "@/components/ui/sections/FAQsSection";
import Reviews from "@/components/ui/sections/Reviews";
import { regionalPageFeaturesData, regionalReviews } from "@/constants/UIData";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Suspense } from "react";
import { Metadata } from "next";
import { seoData } from "@/lib/seo/seoConfig";
import { regionalAccordionsData } from "@/constants/AccordionData";
import AppInstall from "@/components/ui/sections/AppInstall";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.regionalEsim;
}

function Page() {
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
      <CountryRegionsHero
        heading="Regional eSIM by Yaalo - One Connection for Every Border"
        description="Yaalo keeps your world connected, no matter where your map takes you."
      />

      {/* Local, Regional and Global pages links for data only and data voice packages */}
      <CountryRegionNavigation tabsLinks={dataOnlyLinks} />

      {/* Regional data only packages  */}
      <section className="container mt-16">
        <div>
          <h2 className="text-center font-montserrat text-h2-base font-600 leading-normal md:text-h2-md xl:text-start xl:text-h2-xl">
            Explore Best Regional eSIM Plans Across Continents!
          </h2>
        </div>

        <Suspense
          fallback={
            <section className="mt-16 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 20 }).map((item, index) => (
                <Skeleton className="h-[200px] w-full" key={index} />
              ))}
            </section>
          }
        >
          {/* just a wrapper to fetch regions that have data only packages  */}
          <RegionsWithDataOnly />
        </Suspense>
      </section>

      {/* advantages card  */}
      <section className="container mt-16">
        <h2 className="text-center font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start xl:text-h2-xl">
          Benefits & Features of Yaalo Regional eSIM
        </h2>
        <div className="mt-16 grid gap-x-[4rem] gap-y-[4rem] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {regionalPageFeaturesData.map((item, index) => (
            <AdvantagesCard key={index} cardData={item} index={index} />
          ))}
        </div>
      </section>

      {/* why choose section  */}
      <WhyRegionalEsim />

      <FAQSection title="Frequently asked questions">
        <Accordions accordions={regionalAccordionsData} />
      </FAQSection>

      <EmailReceive countryName={"any country"} />
      <Reviews reviews={regionalReviews} />
      <AppInstall />
    </>
  );
}

export default Page;
