import esimMain from "@/assets/images/esim-main.png";
import stars from "@/assets/svgs/5Star.svg";
import greenstar from "@/assets/svgs/greenStar.svg";
import Image, { StaticImageData } from "next/image";

interface PropsType {
  heading: React.ReactNode;
  description?: string | React.ReactNode;
  trustpilot?: boolean;
}
function CountryRegionsHero({
  heading,
  description,
  trustpilot = true,
}: PropsType) {
  return (
    <section className="xl:container-fluid bg-primary-lightest">
      <div className="grid px-[1rem] py-[3.5rem] xl:rounded-[2.5rem] container">
        <div className="flex flex-col items-center justify-center gap-[1.5rem] text-center xl:col-span-1">
          {/* Trustpilot Rating */}
          {trustpilot && (
            <>
              <p className="flex items-center justify-center gap-4 text-xs">
                <span className="font-700">Excellent</span>
                <span>
                  <span className="font-700">4.8</span> out of 5
                </span>
                <span className="flex items-center gap-1 font-700">
                  <Image
                    src={greenstar}
                    alt="Trustpilot Rating"
                    height={14}
                    width={13}
                    sizes="auto"
                  />
                  Trustpilot
                </span>
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="relative h-[21.5px] w-[120px]">
                  <Image src={stars} alt="5 stars rating" fill sizes="auto" />
                </div>
                <p className="text-body-sm font-700">500,000+ Downloads</p>
              </div>
            </>
          )}

          <h1 className="font-montserrat text-[27px] font-600 leading-tight md:text-[48px] xl:max-w-[1100px] ">
            {heading}
          </h1>
          <p className="text-sm font-400 sm:text-lg">{description}</p>
        </div>
      </div>
    </section>
  );
}

export default CountryRegionsHero;
