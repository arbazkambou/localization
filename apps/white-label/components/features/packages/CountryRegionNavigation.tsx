import GetSearchPackagesList from "@/components/data-fetching/GetSearchPackagesList";
import SearchPackagesListSkelton from "@/components/ui/skeltons/SearchPackagesListSkelton";
import Link from "next/link";
import { Suspense } from "react";
import NavigationButton from "./NavigationButton";

type IconKey = "local" | "regional" | "global";
interface PropsType {
  tabsLinks: { href: string; label: string; iconKey:IconKey }[];
}
function CountryRegionNavigation({ tabsLinks }: PropsType) {
  return (
    <section>
      <div className="mb-6 mt-10 flex items-center justify-center">
        {/* <TrustpilotWidget /> */}
      </div>
      <div className="container flex w-full flex-col gap-[2.31rem] xl:flex-row xl:justify-between xl:gap-[4rem]">
        {/* search input  */}
        <div className="flex justify-center xl:order-1 xl:w-full xl:justify-start">
          <div className={`w-[98%] xs:w-[90%] md:w-[80%] xl:w-full`}>
            <Suspense
              fallback={<SearchPackagesListSkelton className="bg-accent" />}
            >
              <GetSearchPackagesList />
            </Suspense>
          </div>
        </div>

        {/* pages links  */}
        <Suspense>
          <div className="flex w-full items-center justify-center gap-[0.2rem] xs:gap-[0.5rem] md:gap-[1rem] xl:-order-1 xl:justify-start ">
            {tabsLinks.map((item, index) => (
              <Link href={item.href} key={index} scroll={false}>
                <NavigationButton item={item}/>
              </Link>
            ))}
          </div>
        </Suspense>
      </div>
    </section>
  );
}

export default CountryRegionNavigation;
