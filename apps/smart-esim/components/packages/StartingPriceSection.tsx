import Image from "next/image";
import earth from "@/assets/images/globalEarth.png";
import Link from "next/link";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs";
import { ArrowUpRight, Earth, Map, MapPinned } from "lucide-react";
import PrimaryButton from "../ui/buttons/PrimaryButton";
import { Suspense } from "react";
import GetCountriesWithStartingPrice from "../data-fetching/GetCountriesWithStartingPrice";
import { PackageCardSkelton } from "../ui/skeltons/PackageCardSkeleton";
import TabContent from "./TabContent";
import RegionsWithDataOnly from "../features/packages/RegionsWithDataOnly";
import { Locale, useTranslations } from "next-intl";

function CountriesSection({ locale }: { locale: Locale }) {
  const t = useTranslations("HomePage.startingPrice");
  return (
    <section className="container mt-16 bg-background">
      <Tabs defaultValue="local">
        <div className="flex flex-col gap-[2.38rem]">
          <div className="flex flex-col gap-5">
            <h2 className="text-center font-montserrat text-h2-base font-600 md:text-start md:text-h2-md">
              {t("title")}
            </h2>
          </div>

          <div className="flex flex-col gap-[2.38rem] md:flex-row md:justify-between md:gap-[1.8rem]">
            <TabsList className="flex items-center justify-between gap-0.5 !bg-muted px-1.5 py-1.5 text-muted-foreground xl:gap-4">
              <TabsTrigger
                value="local"
                className="flex cursor-pointer bg-background items-center gap-2 font-500 transition-all data-[state=active]:bg-primary data-[state=active]:font-600 data-[state=active]:text-background  data-[state=active]:shadow xl:w-[130px]"
              >
                <MapPinned size={20} />
                {t("tabs.local")}
              </TabsTrigger>
              <TabsTrigger
                value="regional"
                className="flex cursor-pointer bg-background items-center gap-2 font-500 transition-all data-[state=active]:bg-primary data-[state=active]:font-600 data-[state=active]:text-background data-[state=active]:shadow xl:w-[130px]"
              >
                <Map size={20} />
                {t("tabs.regional")}
              </TabsTrigger>
              <TabsTrigger
                value="global"
                className="flex cursor-pointer bg-background w-[130px] items-center gap-2 font-500 transition-all  data-[state=active]:bg-primary data-[state=active]:font-600 data-[state=active]:text-background data-[state=active]:shadow"
              >
                <Earth size={20} />
                {t("tabs.global")}
              </TabsTrigger>
            </TabsList>

            <div className="hidden items-center md:flex">
              <PrimaryButton
                href="/esim/"
                variant="link"
                className="bg-primary text-background cursor-pointer hover:bg-background hover:text-foreground"
              >
                {t("allDestinations")}
              </PrimaryButton>
            </div>
          </div>

          {/* Data Only Packages  */}
          <TabsContent value="local">
            <Suspense
              fallback={
                <div className="grid gap-x-[1.2rem] gap-y-[1rem] sm:grid-cols-2 md:gap-y-[1.5rem] lg:grid-cols-3 xl:grid-cols-4">
                  {Array.from({ length: 20 }).map((item, index) => (
                    <PackageCardSkelton key={index} />
                  ))}
                </div>
              }
            >
              <GetCountriesWithStartingPrice locale={locale} />
            </Suspense>
          </TabsContent>

          <TabContent value="regional">
            <Suspense
              fallback={
                <div className="grid gap-x-[1.2rem] gap-y-[1rem] sm:grid-cols-2 md:gap-y-[1.5rem] lg:grid-cols-3 xl:grid-cols-4">
                  {Array.from({ length: 20 }).map((item, index) => (
                    <PackageCardSkelton key={index} />
                  ))}
                </div>
              }
            >
              <RegionsWithDataOnly locale={locale} />
            </Suspense>
          </TabContent>

          <TabContent value="global">
            <Link
              href={"/global"}
              className="group relative flex max-w-[529px] flex-col gap-2 rounded-[19.5px] bg-background border hover:border-primary transition-all hover:cursor-pointer hover:text-primary hover:shadow-xl xl:gap-10 px-[22.5px] py-[19.5px] xl:hover:scale-105"
            >
              <div className="flex flex-col xl:gap-2">
                <div className="flex items-center gap-2">
                  <p className="font-sans text-2xl font-500 text-foreground transition-all group-hover:text-primary sm:text-[24px]">
                    {t("globalPackage")}
                  </p>
                  <ArrowUpRight className="size-5 transition-all group-hover:rotate-45 xl:size-6" />
                </div>
                <p className="text-[14px] text-foreground-light xl:text-[18px]">
                  {t("noOfCountries")}
                </p>
              </div>

              <div className="absolute right-0 top-0 ">
                <Image
                  src={earth}
                  alt="global countries"
                  width={120}
                  height={120}
                />
              </div>
            </Link>
          </TabContent>
        </div>
      </Tabs>
    </section>
  );
}

export default CountriesSection;
