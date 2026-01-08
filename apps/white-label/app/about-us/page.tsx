import aboutImg from "@/assets/images/about-main.png";
import aeroplane from "@/assets/images/aeroplane.png";
import aeroplaneMob from "@/assets/images/aeroplaneMob.png";
import alexandar from "@/assets/images/alexandar.png";
import americaMen from "@/assets/images/americaMen.png";
import authImage from "@/assets/images/authHero.png";
import dubai from "@/assets/images/dubai.png";
import {
  default as worldLocations,
  default as worldLocationsMob,
} from "@/assets/images/worldLocations.png";
import android from "@/assets/svgs/android.svg";
import globe from "@/assets/svgs/globe.svg";
import ios from "@/assets/svgs/ios.svg";
import AdvantagesCard from "@/components/ui/cards/AdvantagesCard";
import PageTextCard from "@/components/ui/cards/PageTextCard";
import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import { aboutUsFeatures } from "@/constants/UIData";
import { seoData } from "@/lib/seo/seoConfig";
import { Metadata } from "next";
import Image from "next/image";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"];
  return localizedSeo.aboutUs;
}

function Page() {
  const images = [
    {
      imgSrc: americaMen,
      text: "New York",
    },
    {
      imgSrc: alexandar,
      text: "Brazil",
    },
    {
      imgSrc: dubai,
      text: "Dubai",
    },
  ];

  const eSimLaunchedCards = [
    {
      imgSrc: android,
      date: "2021",
      text: "In 2021, Yaalo launched its first travel eSIM ",
    },
    {
      imgSrc: ios,
      date: "2022",
      text: "By 2022, we expanded across continents, with affordable regional data plans",
    },
    {
      imgSrc: globe,
      date: "2025",
      text: "Today, Yaalo is making global connections as easy as unlocking your phone.",
    },
  ];

  const pageTextCardData = {
    paras: [
      "Yaalo was built on a simple belief: staying connected should never be a problem. As eSIM technology evolved, Yaalo focused on making global connectivity more reliable and easier to use across borders. By building on a single global eSIM network, Yaalo enables stable internet access and seamless device connectivity in 200+ destinations. Today, Yaalo supports everyday mobile use, international travel, and IoT applications with a dependable, scalable connectivity solution.",
    ],
  };

  return (
    <>
      <CountryRegionsHero
        heading="About Us - Yaalo Global Connectivity eSIM"
        description="Redefining Travel Connectivity with eSIM for the Modern World"
      />

      {/* country images section  */}
      <section className="container mt-16">
        <div className="flex flex-col gap-[1rem]">
          <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
            Our Story, Our Spark{" "}
          </h2>
          <p className="text-body-sm text-muted-foreground md:text-body-md">
            The frustrating situation of no connectivity whenever someone lands
            in a new country is the reason behind Yaalo. Counting and minimising
            all the troubles, we find Yaalo as a forever connectivity solution.
          </p>

          <div className="relative h-[387px] w-full transition-all hover:scale-105 hover:opacity-90 md:hidden">
            <Image
              src={aeroplaneMob}
              fill
              sizes="auto"
              alt="Yaalo Narrative"
              quality={70}
              className="rounded-[2.5rem]"
              placeholder="blur"
            />
          </div>

          <div className="relative hidden h-[387px] w-full transition-all hover:opacity-90 md:block">
            <Image
              src={aeroplane}
              fill
              sizes="auto"
              className="rounded-[2.5rem]"
              alt="Yaalo Narrative"
              quality={70}
            />
          </div>
          <div className="mt-4 grid gap-[2rem] xl:grid-cols-3">
            {images.map((item, index) => (
              <div
                className="group relative h-[311px] w-full transition-all hover:scale-105 hover:opacity-90"
                key={index}
              >
                <Image
                  src={item.imgSrc}
                  fill
                  sizes="auto"
                  alt={`${item.text} image`}
                  className="rounded-[2.5rem]"
                  placeholder="blur"
                  quality={70}
                />
                <p className="absolute left-[1.9rem] top-[1rem] z-40 text-body-lg font-700 text-background">
                  {item.text}
                </p>
                <div className="absolute inset-0 rounded-[2.5rem] bg-image-overlay-light"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* eSIM Was Launched For Ease section  */}
      <section className="container mt-16">
        <div className="flex flex-col gap-[2rem]">
          <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
            Built for Simplicity, Powered by Freedom
          </h2>
          <div className="grid gap-[2rem] xl:grid-cols-2">
            <div className="relative h-[503px] w-full xl:block xl:w-[90%]">
              <div className="absolute inset-0 z-10 rounded-[1rem] "></div>
              <Image
                src={authImage}
                fill
                sizes="auto"
                quality={70}
                alt="Yaalo"
                className="rounded-[1rem]"
              />
            </div>
            <div className="grid gap-x-[2rem] gap-y-[3rem] xl:grid-cols-2 xl:place-items-center">
              {eSimLaunchedCards.map((item, index) => (
                <div className="flex flex-col items-start gap-2" key={index}>
                  <div className="flex shrink-0 items-center gap-2">
                    <Image
                      src={item.imgSrc}
                      alt={`${item.text}`}
                      height={40}
                      width={40}
                      sizes="auto"
                    />
                    <h3 className="text-xl font-600 text-muted-foreground">
                      {item.date}
                    </h3>
                  </div>
                  <p className="text-lg text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <PageTextCard
            cardData={pageTextCardData}
            className="text-muted-foreground"
          />
        </div>
      </section>

      {/* Our distinctive feature lies in section */}

      <section className="container mt-16 flex flex-col gap-[1rem]">
        <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
          Always With You, Wherever You Land{" "}
        </h2>
        <p className="text-body-sm text-muted-foreground md:text-body-md">
          From departure to return home, Yaalo supports you at every step. And
          if there is any issue, you get 24/7 expert support available for
          multiple time zones. Yaalo Stands out from all because:
        </p>
        <div className="mt-10 grid gap-x-[4rem] gap-y-4 md:gap-y-[4rem] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {aboutUsFeatures.map((item, index) => (
            <AdvantagesCard key={index} cardData={item} />
          ))}
        </div>
      </section>

      {/* world locations image section  */}
      <section className="md:container hidden lg:block relative mt-16">
        <Image
          src={worldLocations}
          alt="world locations"
          placeholder="blur"
          className="rounded-[2rem]"
          quality={70}
        />
      </section>
    </>
  );
}

export default Page;
