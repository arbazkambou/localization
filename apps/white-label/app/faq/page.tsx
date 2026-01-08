import { Metadata } from "next";
import { seoData } from "@/lib/seo/seoConfig";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import FAQsPage from "@/components/ui/sections/FAQsPage";

export async function generateMetadata(): Promise<Metadata> {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.faqs;
}

function Page() {
  return (
    <>
      <CountryRegionsHero
        heading="Frequently Asked Questions"
        description="Understand every eSIM-related question you have in your mind for seamless connectivity"
      />
      <FAQsPage />
    </>
  );
}

export default Page;
