import MyEsimsPage from "@/components/pages/MyEsimsPage";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";
import { Suspense } from "react";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.mySims;
}

async function Page() {
  return (
    <Suspense>
      <MyEsimsPage />
    </Suspense>
  );
}

export default Page;
