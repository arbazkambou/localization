import { Country } from "@workspace/core/types/services/packages/packages.types";
import WiderCoverageClient from "./WiderCoverageClient";
import { getCountriesWithStartingPrice } from "@workspace/core/services/packages/packages.services";

export default async function WiderCoverage() {
  let countries: Country[] = [];

  try {
    const response = await getCountriesWithStartingPrice();
    if (response && Array.isArray(response)) {
      countries = response; 
    }
  } catch (err) {
    console.error("Failed to load countries:", err);
  }

  return (
    <div className="w-full">
      <h3 className="text-[1.25rem] font-bold mb-2 text-foreground">
        Looking for wider coverage?
      </h3>
      <p className="text-body-base text-muted-foreground mb-6">
        Explore our eSIM plans starting at the listed price for seamless
        connectivity.
      </p>

      <WiderCoverageClient countries={countries} />
    </div>
  );
}
