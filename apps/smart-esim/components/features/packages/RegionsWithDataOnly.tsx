import RegionImageCard from "@/components/ui/cards/RegionImageCard";
import { getRegionsThatHavePackages } from "@workspace/core/services/packages/packages.services";
import africa from "@/assets/images/africa.png";
import asia from "@/assets/images/southEastAsia.png";
import caribbean from "@/assets/images/caribbean.png";
import europe from "@/assets/images/europe.png";
import gcc from "@/assets/images/middleEast.png";
import middleEast from "@/assets/images/middleEast.png";
import northAmerica from "@/assets/images/northAmerica.png";
import oceania from "@/assets/images/oceania.png";
import southAmerica from "@/assets/images/southAmerica.png";
import { Locale } from "next-intl";

async function RegionsWithDataOnly({ locale }: { locale: Locale }) {
  const regions = await getRegionsThatHavePackages(locale);

  const customRegions = regions.map((item) => {
    const { name } = item;
    if (name === "Africa") {
      return { ...item, imgSrc: africa };
    } else if (name === "Asia") {
      return { ...item, imgSrc: asia };
    } else if (name === "Caribbean") {
      return { ...item, imgSrc: caribbean };
    } else if (name === "Europe") {
      return { ...item, imgSrc: europe };
    } else if (name === "GCC Middle East") {
      return { ...item, imgSrc: gcc };
    } else if (name === "Middle East") {
      return { ...item, imgSrc: middleEast };
    } else if (name === "North America") {
      return { ...item, imgSrc: northAmerica };
    } else if (name === "Oceania") {
      return { ...item, imgSrc: oceania };
    } else if (name === "South America") {
      return { ...item, imgSrc: southAmerica };
    } else {
      return { ...item, imgSrc: africa };
    }
  });

  return (
    <section className="grid gap-x-[1.2rem] gap-y-[1.3rem] sm:grid-cols-2 md:gap-y-8 lg:grid-cols-3 xl:grid-cols-4">
      {customRegions.map((item, index) => (
        <div key={index}>
          <RegionImageCard
            name={item.name}
            slug={item.slug}
            imgSrc={item.imgSrc}
            index={index}
            starts_at={item.starts_at}
          />
        </div>
      ))}
    </section>
  );
}

export default RegionsWithDataOnly;
