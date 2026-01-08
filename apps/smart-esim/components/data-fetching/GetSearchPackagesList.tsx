import {
  getSearchPackagesList,
  getTopDestinations,
} from "@workspace/core/services/packages/packages.services";
import SearchPackagesListDialog from "../packages/SearchPackagesListDialog";

async function GetSearchPackagesList() {
  const searchPackagesListPromise = getSearchPackagesList();
  const topDesitnationsPromise = getTopDestinations();
  const [searchPackagesList, topDesitnations] = await Promise.all([
    searchPackagesListPromise,
    topDesitnationsPromise,
  ]);
  return (
    <SearchPackagesListDialog
      packagesList={searchPackagesList}
      topDestinationsList={topDesitnations}
    />
  );
}

export default GetSearchPackagesList;
