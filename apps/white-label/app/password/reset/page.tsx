import PasswordResetPage from "@/components/pages/PasswordResetPage";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.passwordReset;
}

function Page() {
  return <PasswordResetPage />;
}

export default Page;
