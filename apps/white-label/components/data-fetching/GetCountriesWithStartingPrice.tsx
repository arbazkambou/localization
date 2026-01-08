import CountriesWithStartingPrice from "@/components/packages/CountriesWithStartingPrice";
import { getCountriesWithStartingPrice } from "@workspace/core/services/packages/packages.services";

async function GetCountriesWithStartingPrice() {
  const counrtiesWithStaringPrice = await getCountriesWithStartingPrice();
  return <CountriesWithStartingPrice countries={counrtiesWithStaringPrice} />;
}

export default GetCountriesWithStartingPrice;
