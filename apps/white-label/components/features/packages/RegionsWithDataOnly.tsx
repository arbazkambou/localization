import RegionImageCard from "@/components/ui/cards/RegionImageCard";
import { getRegionsThatHavePackages } from "@workspace/core/services/packages/packages.services";
import africa from "@/assets/images/afrigaImg.svg";
import asia from "@/assets/images/asiaImg.svg";
import caribbean from "@/assets/images/caribbeanImg.svg";
import europe from "@/assets/images/europeImg.svg";
import gcc from "@/assets/images/gccImg.svg";
import middleEast from "@/assets/images/middleEastImg.svg";
import northAmerica from "@/assets/images/northAmericaImg.svg";
import oceania from "@/assets/images/OceaniaImg.svg";
import southAmerica from "@/assets/images/southAmericaImg.svg";

async function RegionsWithDataOnly() {
  const regions = await getRegionsThatHavePackages();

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
    <section className="grid gap-10 sm:grid-cols-2 xl:grid-cols-5">
      {customRegions.map((item, index) => (
        <div key={index} className="flex w-full items-center justify-center">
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
