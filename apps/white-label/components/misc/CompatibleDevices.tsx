import CompatibilitySuccessModal from "@/components/ui/dialogs/CompatibilitySuccessDialog";
import FooterLink from "@/components/ui/links/FooterLink";
import { useCompatibleDevices } from "@workspace/core/hooks/misc/useCompatibleDevices";
import { Input } from "@workspace/ui/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { Spinner } from "@workspace/ui/components/spinner";
import { usePathname } from "next/navigation";
import { useState } from "react";

function CompatibleDevices({
  setShowCompatibilityDialog,
}: {
  setShowCompatibilityDialog: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const {
    filteredBrands,
    setSelectedBrand,
    selectedBrand,
    filteredDevices,
    searchQuery,
    setSearchQuery,
    isLoading,
    selectedDevice,
    setSelectedDevice,
  } = useCompatibleDevices();
  const pathname = usePathname();

  return (
    <>
      {pathname !== "/esim-compatible-devices/" && (
        <p className="flex flex-col gap-1 text-sm opacity-80 sm:flex-row">
          Here you can write your device name, Or check our {" "}
          <FooterLink
            href="/esim-compatible-devices/"
            className="text-primary underline underline-offset-4"
          >
            Supported Devices Page
          </FooterLink>
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          placeholder="Search for your device"
          className="rounded-[0.6rem] border shadow-none"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Select
          value={selectedBrand}
          onValueChange={(value) => setSelectedBrand(value)}
        >
          <SelectTrigger className="h-full! rounded-[0.6rem] border shadow-none  flex items-center">
            <SelectValue placeholder="Choose a brand" />
          </SelectTrigger>
          <SelectContent>
            {filteredBrands.map((brand, index) => (
              <SelectItem key={index} value={brand}>
                {brand}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="barMini max-h-[280px] min-h-[280px] sm:min-h-[600px] sm:max-h-[600px] overflow-auto rounded-[0.6rem] border px-2 py-4">
        <div className="flex flex-col gap-1">
          {isLoading ? (
            <div className="flex items-center justify-center min-h-[200px]">
              <Spinner className="size-10 text-primary" />
            </div>
          ) : filteredDevices.length > 0 ? (
            filteredDevices.map((device, index) => (
              <p
                className="cursor-pointer rounded-[0.6rem] px-3 py-2 text-body-base transition-all hover:bg-muted"
                key={index}
                onClick={() => {
                  setSelectedDevice(device.model);
                  setShowSuccessModal(true);
                }}
              >
                {device.model}
              </p>
            ))
          ) : (
            <p className="cursor-pointer rounded-[0.6rem] px-3 py-2 text-body-base transition-all hover:bg-muted">
              No device found 🙂
            </p>
          )}
        </div>
      </div>
      <CompatibilitySuccessModal
        setShowSuccessModal={setShowSuccessModal}
        showSuccessModal={showSuccessModal}
        deviceName={selectedDevice}
        setShowCompatibilityDialog={setShowCompatibilityDialog}
      />
    </>
  );
}

export default CompatibleDevices;
