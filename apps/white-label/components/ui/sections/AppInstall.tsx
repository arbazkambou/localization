import stars from "@/assets/svgs/5Star.svg";
import greenStar from "@/assets/svgs/greenStars.svg";
import Image from "next/image";
import SocialsButtons from "@/components/ui/buttons/SocialsButtons";
import appSs from "@/assets/images/phoneLg.png";

interface PropsType {
  title?: string;
  description?: string;
}

function AppInstall({ title, description }: PropsType) {
  return (
    <section className="relative mt-16 bg-linear-to-r from-[#f3e8b2] to-[#FFD300] pb-12 pt-14 xl:container sm:rounded-[2.5rem] xl:mt-36 overflow-hidden">
      <div className="grid gap-x-12 gap-y-8 xl:grid-cols-2">
        <div className="flex flex-col items-center gap-8 xl:items-start xl:ps-8">
          {/* <p className="flex items-center justify-center gap-4 text-xs xl:justify-start text-dark">
            <span className="font-700">Excellent</span>
            <span>
              <span className="font-700">4.8</span> out of 5
            </span>
            <span className="flex items-center gap-1 font-700">
              <Image
                src={greenStar}
                alt="Trustpilot Rating"
                height={14}
                width={13}
                sizes="auto"
              />
              Trustpilot
            </span>
          </p> */}
          <div className="flex items-center gap-4">
            <div className="relative h-[21.5px] w-[120px]">
              <Image
                src={stars || "/placeholder.svg"}
                alt="5 stars rating"
                fill
                sizes="auto"
              />
            </div>
            <p className="text-body-sm font-700 text-dark">
              500,000+ Downloads
            </p>
          </div>

          <div>
            {title ? (
              <h3 className="text-center font-montserrat text-h2-base font-600 text-dark md:text-h2-md xl:text-start xl:text-[2.3rem] 2xl:text-h2-xl">
                {title}
              </h3>
            ) : (
              <h2 className="text-center font-montserrat text-h2-base sm:leading-tight px-1 sm:px-0 font-600 text-dark md:text-h2-md xl:text-start xl:text-[2.3rem] 2xl:text-h2-xl">
                Get Control of Every eSIM Profile with the Yaalo App{" "}
              </h2>
            )}
            {description ? (
              <p className="mt-[1.31rem] text-center text-body-sm text-dark opacity-80 xl:text-start xl:text-body-md">
                {description}
              </p>
            ) : (
              <p className="mt-[1.31rem] text-center px-2 sm:px-0 text-body-sm text-dark  xl:text-start xl:text-body-md">
                Your travel companion is in your pocket. Buy, install, top-up,
                and manage multiple eSIM profiles from one app.
              </p>
            )}
          </div>
          <div className="z-50">
            <SocialsButtons />
          </div>
        </div>
        <div>
          {/* Mobile phone image - visible on smaller screens */}
          <div className="relative h-[260px] w-full xl:hidden">
            <Image
              src={appSs}
              alt="Mobile app on phones"
              fill
              sizes="(max-width: 1279px) 100vw, 0vw"
              className="object-contain"
            />
          </div>

          {/* Desktop phone image - visible only on xl screens and above */}
          <div
            className={`absolute right-0 hidden h-[490px] w-full xl:block bottom-0`}
          >
            <Image
              src={appSs}
              alt="Mobile app on phones"
              fill
              sizes="(min-width: 1280px) 50vw, 0vw"
              className="object-contain object-right "
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppInstall;
