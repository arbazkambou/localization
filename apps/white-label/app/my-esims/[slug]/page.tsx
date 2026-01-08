import GetEsimDetail from "@/components/sims/GetEsimDetail";
import SimDetailSkeleton from "@/components/ui/skeltons/SimDetailSkeleton";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";
import { Suspense } from "react";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.mySimDetail;
}

async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className="container mt-16">
      <h1 className="text-center font-montserrat text-h1-base font-600 md:text-start md:text-h1-md xl:text-h1-xl">
        eSIM Details
      </h1>
      <p className="mt-[1.25rem] text-center text-body-sm md:text-start md:text-body-md">
        Reach out to the world’s most reliable eSim services
      </p>
      <Suspense fallback={<SimDetailSkeleton />}>
        <GetEsimDetail params={params} />
      </Suspense>
    </div>
  );
}

export default Page;
