"use client";

import { Button } from "@workspace/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { ListFilter, X } from "lucide-react";

function PackagesFilters({
  openFilters,
  setOpenFilters,
  handleClearFilter,
  handleFilterByData,
  handleFilterByValidity,
  isAnyFilterApplied,
  dataFilter,
  validityFilter,
  dataFilterOptions,
  validityFilterOptions,
}: {
  openFilters: boolean;
  setOpenFilters: React.Dispatch<React.SetStateAction<boolean>>;
  handleFilterByData: (filter: string) => void;
  handleFilterByValidity: (filter: string) => void;
  handleClearFilter: () => void;
  isAnyFilterApplied: boolean;
  dataFilter: number | null;
  validityFilter: number | null;
  validityFilterOptions: {
    package_validity: number;
    package_validity_unit: string;
  }[];
  dataFilterOptions: {
    data_quantity: number;
    data_unit: string;
  }[];
}) {
  return (
    <DropdownMenu open={openFilters} onOpenChange={setOpenFilters}>
      <DropdownMenuTrigger asChild>
        <Button
          className="flex max-h-[32px] max-w-[88px] items-center gap-2"
          variant={"outline"}
        >
          <ListFilter size={20} className="shrink-0 text-primary" />
          Filter
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="flex min-w-[232px] flex-col gap-4 px-4 py-3">
        <div className="flex items-center justify-between">
          <p className="text-base font-500">Filter</p>
          <X
            size={20}
            onClick={() => setOpenFilters(false)}
            className="transition-colors hover:text-primary"
          />
        </div>

        <div className="flex items-center justify-between">
          <Select
            onValueChange={handleFilterByData}
            value={dataFilter ? String(dataFilter) : ""}
          >
            <SelectTrigger className="w-[90px]">
              <SelectValue placeholder="Data" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Select Data</SelectLabel>
                {dataFilterOptions.map((data, index) => {
                  const { data_quantity, data_unit } = data;
                  return (
                    <SelectItem value={`${data.data_quantity}`} key={index}>
                      {data_quantity <= 0
                        ? "Unlimited"
                        : `${data_quantity} ${data_unit}`}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select
            value={validityFilter ? String(validityFilter) : ""}
            onValueChange={handleFilterByValidity}
          >
            <SelectTrigger className="w-[90px]">
              <SelectValue placeholder="Day" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Select Days</SelectLabel>
                {validityFilterOptions.map((validity, index) => {
                  const { package_validity, package_validity_unit } = validity;
                  return (
                    <SelectItem value={`${package_validity}`} key={index}>
                      {package_validity} {package_validity_unit}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          {isAnyFilterApplied && (
            <Button className="max-h-[35px]" onClick={handleClearFilter}>
              Reset Filter
            </Button>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default PackagesFilters;
