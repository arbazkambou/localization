import CountryPackagesSection from "@/components/packages/CountryPackagesSection";
import PagesMeta from "@/components/packages/PagesMeta";
import AppInstall from "@/components/ui/sections/AppInstall";
import EsimSteps from "@/components/ui/sections/EsimSteps";
import FAQSection from "@/components/ui/sections/FAQsSection";
import { HOST } from "@workspace/core/constants/host.constants";
import { FAQ_NAMESPACES } from "@/types/keys";
import { generateDynamicSeo } from "@workspace/core/helpers/generateDynamicSeo";
import {
  getMetaDataOfRegion,
  getPackagesOfRegion,
  getRegionsThatHavePackages,
} from "@workspace/core/services/packages/packages.services";
import { Metadata } from "next";
import { hasLocale, Locale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";

type PropsType = {
  params: Promise<{ slug: string; locale: Locale }>;
};

export async function generateStaticParams() {
  const response = await getRegionsThatHavePackages();

  return response.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PropsType): Promise<Metadata> {
  const { slug, locale } = await params;
  const data = await getMetaDataOfRegion(slug, locale);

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
    url: `${HOST}region/${slug}/`,
    image: image_url || `${HOST}images/logo-1x1-new.png`,
    publishedTime: created_at || updated_at,
    modifiedTime: created_at || updated_at,
  });
}

async function Page({ params }: PropsType) {
  const { slug } = await params;
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const getPackagesOfRegionPromise = getPackagesOfRegion(slug, locale);
  const getMetaDataOfRegionPromise = getMetaDataOfRegion(slug);

  const [packagesOfRegion, metaDataOfRegion] = await Promise.all([
    getPackagesOfRegionPromise,
    getMetaDataOfRegionPromise,
  ]);

  const { region, data: packages } = packagesOfRegion;

  const {
    name: regionName,
    banner: regionImage,
    image_url: regionFlag,
  } = region;

  const { page_description, page_technical_specs, page_features } =
    metaDataOfRegion;

  const showMetaDataOfPages =
    page_description && page_technical_specs && page_features;

  const accordionData = [
    {
      title: `Which eSIM data plan should I choose for ${regionName}?`,
      body: "Choose a plan based on your data needs and length of stay. eSIMCard offers various local, regional, and global plans from a duration of 1 to 30 days.",
    },
    {
      title: `How to buy eSIM in ${regionName}?`,
      body: "You can purchase an eSIM online from eSIMCard's website or app available for iOS and Android. Just select your desired plan, and follow the checkout process.",
    },
    {
      title: `How to activate eSIM for ${regionName}?`,
      body: "After purchasing, you can activate your eSIM through eSIMCard's app, available on both Android and iOS. The process involves scanning the eSIM QR code provided after purchase.",
    },
    {
      title: `How to use eSIM in ${regionName}?`,
      body: "Ensure your device is eSIM-supported. Install the eSIM using the provided QR code and choose it as your active cellular plan in your device settings.",
    },
    {
      title: "When does my data plan start?",
      body: "Once you have reached your destination and consumed the first byte of data, your eSIM data plan is considered active. From this point, the data usage is counted towards your plan's allowance.",
    },
    {
      title: "Can I top-up or extend the data on my eSIM?",
      body: "Yes, you can top-up or extend your data plan through the eSIMCard app, where you can manage your plans and purchase additional data as needed.",
    },
    {
      title: "Can I get a refund from eSIMCard?",
      body: "At eSIMCard, refunds are available for coverage issues, technical issues, or incorrect charges. Refund requests must be submitted within 12 days, and if approved, the amount will be returned within 1 to 3 business days.",
    },
    {
      title: "What is the fair usage policy for eSIM unlimited data plans?",
      body: "According to the Fair Usage Policy (FUP), in rare scenarios, internet speed may be reduced after using 1 GB of data daily. Normal speeds resume the next day to ensure consistent service for all users.",
    },
    {
      title: "Can I use my SIM card and eSIMCard eSIM at the same time?",
      body: "Yes, if your device supports dual SIM functionality, you can use both a physical SIM card and an eSIM simultaneously.",
    },
    {
      title: "Can I tether/use a Personal Hotspot?",
      body: "Yes, you can use tethering and set up a personal hotspot with your eSIM from eSIMCard. This allows you to share your internet connection with other devices while traveling.",
    },
  ];

  return (
    <>
      <section className="container mt-16">
        <CountryPackagesSection
          packages={packages}
          countryFlag={regionFlag}
          countryImage={regionImage}
          countryName={regionName}
        />
      </section>

      {showMetaDataOfPages && (
        <section className="container mt-16">
          <PagesMeta
            countryName={regionName}
            description={page_description}
            features={page_features}
            technicalSpecs={page_technical_specs}
          />
        </section>
      )}

      <EsimSteps countryName={regionName} />

      <FAQSection
        namespace={FAQ_NAMESPACES.RegionalSlug}
        values={{ region: regionName }}
      />

      <AppInstall />
    </>
  );
}

export default Page;
