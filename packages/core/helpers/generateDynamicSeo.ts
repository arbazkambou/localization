import { Metadata } from "next";
import { SITE_NAME } from "../constants/host.constants";

export function generateDynamicSeo(seoData: {
  head_title?: string | null;
  meta_title?: string | null;
  meta_description: string | null;
  meta_keywords: string | null;
  url: string;
  image: string;
  publishedTime: string | null;
  modifiedTime: string | null;
}): Metadata {
  const {
    head_title,
    meta_description,
    image,
    meta_keywords,
    modifiedTime,
    publishedTime,
    url,
  } = seoData;

  return {
    title: head_title,
    description: meta_description,
    keywords: meta_keywords,
    openGraph: {
      title: head_title ? head_title : undefined,
      description: meta_description ? meta_description : undefined,
      url: url,
      siteName: SITE_NAME,
      images: image,
      type: "article",
      publishedTime: publishedTime ? publishedTime : undefined,
      modifiedTime: modifiedTime ? modifiedTime : undefined,
    },
    twitter: {
      card: "summary",
      site: "@yaalo",
      title: head_title ? head_title : undefined,
      description: meta_description ? meta_description : undefined,
      images: image,
    },
    alternates: {
      canonical: url,
      languages: {
        "en-US": url,
        en: url,
        "x-default": url,
      },
    },
  };
}
