import { generateSlug } from "@workspace/core/helpers/generateSlug";
import { Country } from "@workspace/core/types/services/packages/packages.types";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PropsType {
  country: Country;
}

function StartingPriceCard({ country }: PropsType) {
  return (
    <Link
      className="relative group flex justify-between rounded-lg border px-[1.06rem] py-[0.94rem] transition-all hover:scale-105 hover:border-primary hover:bg-background hover:shadow-2xl overflow-hidden"
      href={
        country.slug
          ? `/esim-${country.slug}/`
          : `/esim-${generateSlug(country.name)}/`
      }
    >
      <div className="flex items-center gap-3">
        <div className="relative h-12 w-[60px]">
          <Image
            src={country.image_url}
            alt={`${country.name} flag`}
            sizes="auto"
            fill
            className="shrink-0 rounded object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-body-base font-500">{country.name}</h3>
          <p className="text-sm">Starts at ${country.starts_at}</p>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 bg-[url('/images/arrow-bg.png')] bg-no-repeat bg-contain bg-position-[90%_100%] w-16 h-14 flex items-center justify-center">
        <ArrowUpRight className="transition-transform group-hover:rotate-45 absolute bottom-0 right-2" />
      </div>
    </Link>
  );
}

export default StartingPriceCard;
