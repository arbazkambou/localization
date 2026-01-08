import CountryPackagesSection from "@/components/packages/CountryPackagesSection";
import PagesMeta from "@/components/packages/PagesMeta";
import EmailReceive from "@/components/presentational/EmailReceive";
import AppInstall from "@/components/ui/sections/AppInstall";
import EsimSteps from "@/components/ui/sections/EsimSteps";
import FAQSection from "@/components/ui/sections/FAQsSection";
import WhyEsim from "@/components/ui/sections/WhyEsim";
import WiderCoverage from "@/components/ui/sections/WiderCoverage";
import { routing } from "@/i18n/routing";
import { FAQ_NAMESPACES } from "@/types/keys";
import { generateDynamicSeo } from "@workspace/core/helpers/generateDynamicSeo";
import {
  getCountriesWithStartingPrice,
  getMetaDataOfCountry,
  getPackagesOfCountry,
} from "@workspace/core/services/packages/packages.services";
import { Metadata } from "next";
import { hasLocale, Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type PropsType = {
  params: Promise<{ slug: string; locale: Locale }>;
};

export async function generateStaticParams() {
  const response = await getCountriesWithStartingPrice();

  return response.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PropsType): Promise<Metadata> {
  const { slug, locale } = await params;
  const data = await getMetaDataOfCountry(slug, locale);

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
    url: `https://smartesim.com/esim/${slug}/`,
    image: image_url || "https://smartesim.com/images/logo-1x1-new.png",
    publishedTime: created_at || updated_at,
    modifiedTime: created_at || updated_at,
  });
}

async function Page({ params }: PropsType) {
  const { slug, locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const getPackagesOfCountryPromise = getPackagesOfCountry(slug, locale);
  const getMetaDataOfCountryPromise = getMetaDataOfCountry(slug);

  const [packagesOfCountry, metaDataOfCountry] = await Promise.all([
    getPackagesOfCountryPromise,
    getMetaDataOfCountryPromise,
  ]);

  const { country, data: packages } = packagesOfCountry;

  const {
    name: countryName,
    banner: countryImage,
    image_url: countryFlag,
  } = country;

  const { page_description, page_technical_specs, page_features } =
    metaDataOfCountry;

  const showMetaDataOfPages =
    page_description && page_technical_specs && page_features;

  return (
    <>
      <section className="container mt-16">
        <CountryPackagesSection
          packages={packages}
          countryFlag={countryFlag}
          countryImage={countryImage}
          countryName={countryName}
        />
      </section>

      <section className="container grid xl:grid-cols-[35fr_65fr] gap-6 sm:grid-cols-1 py-12">
        <div className="order-2 sm:order-1">
          <Suspense>
            <WiderCoverage />
          </Suspense>
        </div>
        <div className="order-1 sm:order-2">
          {/* <PaymentMethods /> */}
          {showMetaDataOfPages && (
            <PagesMeta
              countryName={countryName}
              description={page_description}
              features={page_features}
              technicalSpecs={page_technical_specs}
            />
          )}
        </div>
      </section>

      <EsimSteps countryName={countryName} />
      <WhyEsim />

      <EmailReceive />
      <FAQSection namespace={FAQ_NAMESPACES.EsimPage} />
      <AppInstall />
    </>
  );
}

export default Page;
