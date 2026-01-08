"use client";
import { generateSlug } from "@workspace/core/helpers/generateSlug";
import { ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface PropsType {
  slug: string;
  name: string;
  imgSrc: StaticImageData;
  index?: number;
  starts_at: number;
}
function RegionImageCard({ name, slug, imgSrc, starts_at }: PropsType) {
  const t = useTranslations("RegionalPage");
  const pathname = usePathname();
  const locale = useLocale();
  const isArabic = locale === "ar" && pathname.includes("/regional");
  return (
    <Link
      className="relative group flex justify-between rounded-lg border px-[1.06rem] py-[0.94rem] hover:border-primary hover:bg-background hover:shadow-xl overflow-hidden"
      href={slug ? `/regional/${slug}` : `/${generateSlug(name)}`}
    >
      <div className="flex items-center gap-3">
        <div className="relative h-9 w-[54px]">
          <Image
            src={imgSrc}
            alt={`${name} flag`}
            sizes="auto"
            fill
            className="shrink-0 rounded object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-body-base font-500">{name}</h3>
          <p className="text-sm">
            {t("startsAt")} ${starts_at}
          </p>
        </div>
        <ChevronRight
          className={`end-4 absolute ${isArabic ? "rotate-180" : ""}`}
        />
      </div>
    </Link>
  );
}

export default RegionImageCard;
