import LoginPage from "@/components/pages/LoginPage";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.login;
}

function Page() {
  return <LoginPage />;
}

export default Page;
