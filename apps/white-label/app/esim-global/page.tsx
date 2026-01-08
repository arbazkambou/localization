import CountryRegionNavigation from "@/components/features/packages/CountryRegionNavigation";
import CountryPackagesSection from "@/components/packages/CountryPackagesSection";
import PagesMeta from "@/components/packages/PagesMeta";
import Accordions from "@/components/ui/accordion/Accordions";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import AppInstall from "@/components/ui/sections/AppInstall";
import FAQSection from "@/components/ui/sections/FAQsSection";
import WiderCoverage from "@/components/ui/sections/WiderCoverage";
import { globalAccordionData } from "@/constants/AccordionData";
import { globalFeatureData } from "@/constants/UIData";
import { HOST } from "@workspace/core/constants/host.constants";
import { generateDynamicSeo } from "@workspace/core/helpers/generateDynamicSeo";
import {
  getGlobalPackages,
  getMetaDataOfGlobal,
} from "@workspace/core/services/packages/packages.services";

export async function generateMetadata() {
  const data = await getMetaDataOfGlobal();

  const {
    head_title,
    meta_description,
    meta_keywords,
    image_url,
    created_at,
    updated_at,
  } = data;

  return generateDynamicSeo({
    head_title,
    meta_description,
    meta_keywords,
    url: `${HOST}esim-global/`,
    image: image_url || "https://yaalo.com/images/logo-1x1-new.png",
    publishedTime: created_at || updated_at,
    modifiedTime: created_at || updated_at,
  });
}

async function Page() {
  const getPackagesOfGlobalPromise = getGlobalPackages();
  const getMetaDataOfGlobalPromise = getMetaDataOfGlobal();

  const [packagesOfGlobal, metaDataOfGlobal] = await Promise.all([
    getPackagesOfGlobalPromise,
    getMetaDataOfGlobalPromise,
  ]);

  const { data: packages } = packagesOfGlobal;

  const global = {
    name: "Global",
    banner: "/images/globalBanner.webp",
    image_url: "/images/globalFlag.svg",
  };

  const {
    name: globalName,
    banner: globalImage,
    image_url: globalFlag,
  } = global;

  const { page_description, page_technical_specs, page_features } =
    metaDataOfGlobal;

  const showMetaDataOfPages =
    page_description && page_technical_specs && page_features;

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
        heading={<>Roam the World With Yaalo’s Global International eSIM</>}
        description="Best eSIM for travelers to end all hassles on your next world tour"
      />

      <CountryRegionNavigation tabsLinks={dataOnlyLinks} />

      <section className="container mt-16">
        <CountryPackagesSection
          packages={packages}
          countryFlag={globalFlag}
          countryImage={globalImage}
          countryName={globalName}
        />
      </section>

      {/* {showMetaDataOfPages && (
        <section className="container mt-16">
          <PagesMeta
            countryName={globalName}
            description={page_description}
            features={page_features}
            technicalSpecs={page_technical_specs}
          />
        </section>
      )} */}
      <section className="container grid xl:grid-cols-[35fr_65fr] gap-6 sm:grid-cols-1 py-12">
        <div className="order-2 sm:order-1">
          <WiderCoverage />
        </div>
        <div className="order-1 sm:order-2">
          {/* <PaymentMethods /> */}
          {showMetaDataOfPages && (
            <section className="container">
              <PagesMeta
                countryName={globalName}
                description={page_description}
                features={page_features}
                technicalSpecs={page_technical_specs}
              />
            </section>
          )}
        </div>
      </section>

      {/* advantages card  */}
      <section className="container mt-16">
        <h2 className="text-center font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start xl:text-h2-xl">
          Benefits & Features of Yaalo Global eSIM{" "}
        </h2>
        <div className="mt-16 grid gap-x-[4rem] gap-y-[4rem] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {globalFeatureData.map((item, index) => (
            <AdvantagesCard key={index} cardData={item} index={index} />
          ))}
        </div>
      </section>

      <AppInstall />

      <FAQSection title="Frequently asked questions">
        <Accordions accordions={globalAccordionData} />
      </FAQSection>
    </>
  );
}

export default Page;
