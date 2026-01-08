"use client";
import { generateSlug } from "@workspace/core/helpers/generateSlug";
import { ArrowUpRight } from "lucide-react";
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
function RegionImageCard({ name, slug, imgSrc,starts_at }: PropsType) {
  const pathName = usePathname();

  return (
    <div className="w-full">
      <Link
        href={
          pathName === "/data-voice-sms/regional/"
            ? `/esim-${generateSlug(slug)}`
            : `/esim-${slug}/`
        }
        className="w-full relative group flex justify-between rounded-lg border px-[0.5rem] py-[0.94rem] transition-all hover:scale-105 hover:border-primary hover:bg-background hover:shadow-2xl overflow-hidden"
      >
        {/* <div className="group relative h-[200px] w-full overflow-hidden rounded-[0.625rem] transition-transform hover:scale-105">
          <div className="relative z-30 flex h-full flex-col justify-between text-background">
            <h3 className="ms-[1.2rem] mt-[0.5rem] text-start text-body-lg font-700">
              {name}
            </h3>
            <div className="mb-[1.5rem] me-[1.5rem] flex justify-end">
              <ArrowUpRight className="relative z-40 transition-transform group-hover:rotate-45" />
            </div>
          </div>

          <div className="absolute inset-0 z-10 bg-linear-to-r from-black/55 to-transparent"></div>

          
          <Image
            src={imgSrc}
            alt={`eSIM for ${name}`}
            fill
            sizes="auto"
            className="object-cover transition-all group-hover:opacity-75 group-hover:shadow-2xl"
            quality={70}
          />
        </div> */}


        <div className="flex items-center gap-3">
          <div className="relative h-10 w-[54px]">
            <Image
              src={imgSrc}
              alt={`${name} flag`}
              sizes="auto"
              fill
              className="rounded"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-body-base font-500">{name}</h3>
            <p className="text-sm">Starts at ${starts_at}</p>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 bg-[url('/images/arrow-bg.png')] bg-no-repeat bg-contain bg-position-[90%_100%] w-16 h-14 flex items-center justify-center">
          <ArrowUpRight className="transition-transform group-hover:rotate-45 absolute bottom-0 right-2" />
        </div>
      </Link>
    </div>
  );
}

export default RegionImageCard;
