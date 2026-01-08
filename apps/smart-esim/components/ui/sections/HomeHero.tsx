import heroImg from "@/assets/images/hero-img.png";
import GetSearchPackagesList from "@/components/data-fetching/GetSearchPackagesList";
import SmallSocialsButtons from "@/components/ui/buttons/SmallSocialsButtons";
import Image from "next/image";
import { Suspense } from "react";
import SearchPackagesListSkelton from "../skeltons/SearchPackagesListSkelton";
import { getTranslations } from "next-intl/server";

async function HomeHero() {
  const t = await getTranslations("HomePage");
  return (
    <section className="bg-secondary-green/10 ">
      <div className="pt-5 grid xl:grid-cols-2 container items-center">
        {/* LEFT CONTENT */}
        <div className="container">
          <div className="py-10">
            <div className="space-y-6 md:space-y-8 text-center xl:text-left">
              {/* <div className="flex justify-center xl:justify-start">
                <TrustpilotWidget />
              </div> */}

              <div className="flex flex-col gap-6 items-center xl:items-start">
                <h1 className="text-foreground md:max-w-[590px] leading-tight  font-700 max-w-[370px] text-3xl xl:max-w-[790px] xl:text-5xl">
                  {t.rich("hero.title", {
                    highlight: (text) => (
                      <span className="text-primary">{text}</span>
                    ),
                  })}
                </h1>

                <p className="text-xl max-w-[356px] text-foreground md:max-w-[500px] xl:max-w-[600px]">
                  {t.rich("hero.subtitle", {
                    strong: (text) => <span className="font-600">{text}</span>,
                  })}
                </p>
              </div>

              <div className="relative top-2 flex flex-col items-center xl:items-start">
                <div className="flex flex-col gap-4 xl:flex-row xl:-ml-3 xl:items-center w-full max-w-[370px] md:max-w-[600px] mx-auto xl:mx-0">
                  <Suspense fallback={<SearchPackagesListSkelton />}>
                    <GetSearchPackagesList />
                  </Suspense>
                </div>

                <div className="mt-5 flex flex-col gap-3 items-center xl:items-start">
                  {t("hero.downloadApp")} <SmallSocialsButtons />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center md:mb-20 xl:items-end xl:justify-center xl:mt-10">
          {/* Mobile/Tablet Image (Centered Below) */}
          <Image
            src={heroImg}
            alt={t("hero.imageAlt")}
            width={600}
            height={530}
            className="rounded-2xl hidden md:block xl:hidden mx-auto"
          />

          <Image
            src={heroImg}
            alt="Hero"
            width={513}
            height={534}
            className="xl:h-[534px] xl:w-[500px]  rounded-2xl hidden xl:block"
          />
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
