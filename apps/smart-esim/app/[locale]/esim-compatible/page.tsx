import otherMob from "@/assets/images/android.png";
import googlePixelMob from "@/assets/images/google-pixel-mob.png";
import honorMob from "@/assets/images/honor-mob.png";
import huaweiMob from "@/assets/images/huawei-mob.png";
import ipadMob from "@/assets/images/ipad.png";
import iphoneMob from "@/assets/images/iphone.png";
import motorolaMob from "@/assets/images/motorola.png";
import oppoMob from "@/assets/images/oppo-mob.png";
import samsungMob from "@/assets/images/samsung-mob.png";
import sonyMob from "@/assets/images/sony-mob.png";
import xiaomiMob from "@/assets/images/xiaomi-mob.png";
import CompatibleTable from "@/components/tables/CompatibleTable";
import CheckCompatibilityModal from "@/components/ui/dialogs/CheckCompatibilityDialog";
import AppInstall from "@/components/ui/sections/AppInstall";
import FAQSection from "@/components/ui/sections/FAQsSection";
import {
  googlePixel,
  honorPhones,
  huaweiPhones,
  iPhones,
  motorolaPhones,
  motorolaPhones2,
  oppoPhones,
  oppoPhones2,
  otherPhones,
  otherPhones2,
  samsungPhones,
  sonyPhones,
  xiaomiPhones,
  xiaomiPhones2,
} from "@/constants/compatible-phones";
import { seoData } from "@/lib/seo/seoConfig";
import { FAQ_NAMESPACES } from "@/types/keys";
import { Input } from "@workspace/ui/components/input";
import { Search, Smartphone } from "lucide-react";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { hasLocale, Locale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { baseUrl, esimCompatiblePath, PageParams } from "@/constants/constants";
import { generateDynamicSeo } from "@/lib/seo/generateDynamicSeo";

type PageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: {
  params: PageParams;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations(`EsimCompatiblePage.metaData`);
  return generateDynamicSeo({
    meta_title: t(`title`),
    meta_description: t(`description`),
    meta_keywords: t(`keywords`),
    locale,
    url: `${baseUrl}${esimCompatiblePath}`,
  });
}

async function page({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations("EsimCompatiblePage");
  return (
    <>
      {/* <ShowPromotionalBanner /> */}

      <section className="xl:container-fluid bg-primary-lightest">
        <div className=" gap-y-[2.5rem] px-[1rem] py-[3.5rem] container">
          {/* Left Content */}
          <div className="flex my-8 flex-col justify-center items-center gap-[1.5rem] xl:col-span-1">
            <h1 className="text-center font-montserrat text-h1-base font-600 tracking-wide leading-none md:text-h1-md xl:text-start xl:text-h1-xl">
              {t("hero.heading")}
            </h1>
            <p className="text-xs max-w-[360px] text-center md:text-sm md:max-w-[1000px]">
              {t("hero.description")}
            </p>
            <CheckCompatibilityModal>
              <div className="relative max-w-3xl w-full">
                <Input
                  placeholder={t("hero.searchPlaceholder")}
                  className="w-full rounded-[1.4375rem] bg-background text-muted-foreground shadow focus-within:shadow-xl"
                  readOnly
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 transform text-primary" />
              </div>
            </CheckCompatibilityModal>
          </div>
        </div>
      </section>

      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("iPhones.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("iPhones.description")}
            </p>
            <Image src={iphoneMob} alt="iphone" />
          </div>
          <div className="my-4 px-2">
            <ul className="grid grid-cols-2 gap-2 text-base sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5">
              {iPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* iPads section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("iPads.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("iPads.description")}
            </p>
            <Image src={ipadMob} alt="ipad" />
          </div>

          <div className="my-3 px-2">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 md:grid-cols-5 md:gap-4">
              <ul className="">
                <p className="mb-8 mt-2 font-semibold">iPad Pro 11inch</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 1st generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 2nd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
              </ul>
              <ul className="">
                <p className="mb-8 font-semibold">iPad Air</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> iPad Air 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="mb-8 font-semibold">iPad Mini</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="mb-8 font-semibold">iPad Pro 12.9inch</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="font-semibold">iPad</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 7th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 8th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 9th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 10th generation{" "}
                </li>
              </ul>
            </div>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* samsung section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("Samsung.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("Samsung.description")}
            </p>
            <p className="font-semibold text-center text-sm md:text-lg">
              {t("Samsung.descriptionTwo")}
            </p>
            <Image src={samsungMob} alt="samsung" />
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5">
              {samsungPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* google pixel section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              {t("GooglePixel.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("GooglePixel.description")}
            </p>
            <div className="inline-block rounded-sm bg-primary/20 px-3">
              <p className="text-primary">{t("GooglePixel.descriptionTwo")}</p>
            </div>
            <Image src={googlePixelMob} alt="google-pixel" />
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {googlePixel.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Huawei phones section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              {t("Huawei.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("Huawei.description")}
            </p>
            <div className=" rounded-sm bg-primary/20 px-3 ">
              <p className="text-primary">
                <a
                  className="underline hover:text-primary/50"
                  target="_blank"
                  href="https://consumer.huawei.com/en/community/details/Huawei-P40-and-P40-Pro%3A-eSIM-%E2%80%93-Virtual-SIM-Card/topicId_84159/"
                  rel="noopener noreferrer"
                >
                  Huawei P40 Pro+
                </a>{" "}
                {t("Huawei.noSupport")}
              </p>
            </div>

            <Image src={huaweiMob} alt="huwaei" />
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-3 text-base sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4">
              {huaweiPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Oppo mob section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("Oppo.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("Oppo.description")}{" "}
            </p>
            <Image src={oppoMob} alt="oppo" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {oppoPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
              {oppoPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Sony Phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("Sony.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("Sony.description")}
            </p>
            <Image src={sonyMob} alt="sony" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {sonyPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Xiamoi phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("Xiaomi.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("Xiaomi.description")}
            </p>
            <Image src={xiaomiMob} alt="xiaomi" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {xiaomiPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
              {xiaomiPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Motorolla phones section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("Motorola.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("Motorola.description")}
            </p>
            <Image src={motorolaMob} alt="motorola" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {motorolaPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
              {motorolaPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Honor Phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("Honor.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("Honor.description")}
            </p>

            <Image src={honorMob} alt="honor" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {honorPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/*Other android section  */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              {t("OtherAndroid.heading")}
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              {t("OtherAndroid.description")}
            </p>
            <Image src={otherMob} alt="other-mobiles" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {otherPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
              {otherPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Buy Esim section for small screen */}
      {/* <div className="block md:hidden">
        <div className="mx-auto my-16 grid w-5/6 gap-x-[3rem] gap-y-[1.5rem] rounded-[0.70494rem] border px-[1.59rem] py-[2rem] xl:grid-cols-3 xl:gap-y-[2rem]">
          
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <p className="text-[1.17488rem] font-600 text-foreground/80">
                4.9
              </p>
              <Image
                className="h-auto w-auto"
                width={100}
                height={100}
                alt="4.9 rating"
                src={stars}
              />
            </div>
            <p className="mt-3 w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.41rem] text-[0.93225rem] font-500 text-primary">
              Highly Rated
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              Based on 500,000+ customer reviews
            </p>
          </div>

          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <Image
                className="h-auto w-auto"
                src={users}
                alt="Client reviews"
                height={100}
                width={100}
              />
            </div>
            <p className="w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.43rem] text-[0.93225rem] font-500 text-primary">
              Trusted worldwide
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              Over 1 million travelers across the globe have trusted us
            </p>
          </div>

       
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <Image
                className="h-auto w-auto"
                width={45}
                height={45}
                alt="travel friendly"
                src={globe}
              />
            </div>
            <p className="mt-3 w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.41rem] text-[0.93225rem] font-500 text-primary">
              Travel Friendly
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              No swaps, global connectivity ensured
            </p>
          </div>

        
          <div className="col-span-3 flex flex-col items-center justify-center gap-3 xl:flex-row xl:justify-between">
            <p className="text-center text-[0.9225rem] font-semibold text-foreground/80 xl:text-start xl:text-body-lg">
              With Smart eSIM, you can save 100% on roaming fees
            </p>
            <a href="/esim/" rel="nofollow" className="anchor-hover text-color">
              <button className="shrink-0  rounded-pill bg-primary px-[1rem] py-[0.8rem] text-sm text-background">
                Buy eSIM
              </button>
            </a>
          </div>
        </div>
      </div> */}

      {/* Supported by Smartphones */}
      <section className="my-16 text-base">
        <div className="container">
          <h2 className="pb-3 text-h2-base font-semibold text-foreground/80">
            {t("supportedSection.heading")}
          </h2>
          <p className="py-2">{t("supportedSection.description")}</p>
          <p>{t("supportedSection.descriptionTwo")}</p>

          <CompatibleTable />
        </div>
      </section>

      <FAQSection namespace={FAQ_NAMESPACES.EsimCompatiblePage} />
      <AppInstall />
    </>
  );
}

export default page;
