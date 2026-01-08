import BlogsPage from "@/components/blog/BlogsPage";
import { seoData } from "@/lib/seo/seoConfig";
import { BlogSearchParams } from "@workspace/core/types/services/blog/Blogs";
import { Metadata } from "next";
import { Suspense } from "react";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"];
  return localizedSeo.blog;
}

interface PropsType {
  searchParams: BlogSearchParams;
}

async function Page({ searchParams }: PropsType) {
  return (
    <Suspense>
      <BlogsPage searchParams={searchParams} />
    </Suspense>
  );
}

export default Page;
