import heroImg from "@/assets/images/hero-img.png";
import GetSearchPackagesList from "@/components/data-fetching/GetSearchPackagesList";
import TrustpilotWidget from "@/components/third-party/TrustpilotWidget";
import SmallSocialsButtons from "@/components/ui/buttons/SmallSocialsButtons";
import Image from "next/image";
import { Suspense } from "react";
import SearchPackagesListSkelton from "../skeltons/SearchPackagesListSkelton";

function HomeHero() {
  return (
    <section className="bg-[#3a393a]">
      <div className="pt-5 grid xl:grid-cols-2 container items-center">
        <div className="container">
          <div className="py-10">
            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center justify-center xl:-ms-3 xl:justify-start">
                {/* <TrustpilotWidget /> */}
              </div>

              <div className="flex flex-col gap-6">
                <h1 className="text-center text-primary-foreground font-montserrat text-4xl xl:text-start xl:text-6xl">
                  <span className="font-700 text-primary">Yaalo eSIM</span>{" "}
                  <br /> Roam the <span className="font-700">World,</span>{" "}
                  <br />
                  <span className="font-700">Not </span>the Fees!{" "}
                </h1>
                <p className="text-sm opacity-80 xl:text-xl text-primary-foreground text-center xl:text-start">
                  Your trips just got easier. With the purchase of Yaalo eSIM,
                  you land, connect, and get instant 5G data in 200+
                  destinations at local rates.
                </p>
              </div>

              <div className="relative top-2 flex flex-col items-center xl:items-start">
                <div className="flex flex-col gap-4 xl:flex-row md:w-120 w-full">
                  <Suspense fallback={<SearchPackagesListSkelton />}>
                    <GetSearchPackagesList />
                  </Suspense>
                </div>
                <div className="mt-5 flex flex-col gap-3 items-center xl:items-start">
                  <p className="text-primary-foreground">Download the App</p>
                  <SmallSocialsButtons />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center md:mb-20 xl:items-end xl:justify-center xl:mt-10">
          {/* Mobile/Tablet Image (Centered Below) */}
          <Image
            src={heroImg}
            alt="Hero"
            width={600}
            height={530}
            className="rounded-2xl hidden md:block xl:hidden mx-auto"
          />

          <Image
            src={heroImg}
            alt="Hero"
            width={513}
            height={534}
            className="xl:h-[534px] xl:w-[500px] ml-32 rounded-2xl hidden xl:block"
          />
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
