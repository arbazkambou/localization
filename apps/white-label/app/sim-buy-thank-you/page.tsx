import GetThankYouPageInfo from "@/components/purchase/GetThankYouPageInfo";
import { ThankYouSkeleton } from "@/components/ui/skeltons/ThankYouSkeleton";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";
import { Suspense } from "react";

type PropsType = {
  searchParams: Promise<{ status: string }>;
};

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.thankYou;
}

async function Page({ searchParams }: PropsType) {
  return (
    <Suspense fallback={<ThankYouSkeleton />}>
      <GetThankYouPageInfo searchParams={searchParams} />
    </Suspense>
  );
}

export default Page;
