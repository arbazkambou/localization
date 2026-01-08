import RegisterPage from "@/components/pages/RegisterPage";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.register;
}

function Page() {
  return <RegisterPage />;
}

export default Page;
