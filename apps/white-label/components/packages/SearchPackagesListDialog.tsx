"use client";

import SearchPackagesList from "@/components/packages/SearchPackagesList";
import { useMediaQuery } from "@workspace/core/hooks/ui/useMediaQuery";
import {
  Country,
  SearchPackagesListReturn,
} from "@workspace/core/types/services/packages/packages.types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@workspace/ui/components/drawer";
import { Input } from "@workspace/ui/components/input";
import { Search } from "lucide-react";
import { useState } from "react";

type PropsType = {
  topDestinationsList: Country[];
  packagesList: SearchPackagesListReturn;
  dialogTrigger?: React.ReactNode;
};

function SearchPackagesListDialog({
  packagesList,
  topDestinationsList,
  dialogTrigger,
}: PropsType) {
  const [showDialog, setShowDialog] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return isDesktop ? (
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
      <DialogTrigger asChild>
        {dialogTrigger ? (
          dialogTrigger
        ) : (
          <div className="relative z-50 w-full">
            <Input
              placeholder="Where are you flying next?"
              className="w-full rounded-full shadow bg-background"
              readOnly
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 transform text-muted-foreground" />
          </div>
        )}
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-montserrat text-lg font-semibold">
            Where are you flying next?
          </DialogTitle>
        </DialogHeader>
        <SearchPackagesList
          packagesList={packagesList!}
          topDestinationsList={topDestinationsList}
          setShowDialog={setShowDialog}
        />
      </DialogContent>
    </Dialog>
  ) : (
    <Drawer
      repositionInputs={true}
      open={showDialog}
      onOpenChange={setShowDialog}
    >
      <DrawerTrigger asChild>
        {dialogTrigger ? (
          dialogTrigger
        ) : (
          <div className="relative z-20 w-full">
            <Input
              placeholder="Where are you flying next?"
              className="w-full rounded-full shadow bg-background"
              readOnly
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 transform text-primary" />
          </div>
        )}
      </DrawerTrigger>
      <DrawerContent className="p-3">
        <DrawerHeader className="p-0">
          <DrawerTitle className="mb-2 text-start font-montserrat text-lg font-semibold">
            Where are you flying next?
          </DrawerTitle>
        </DrawerHeader>
        <SearchPackagesList
          packagesList={packagesList!}
          topDestinationsList={topDestinationsList}
          setShowDialog={setShowDialog}
        />
      </DrawerContent>
    </Drawer>
  );
}

export default SearchPackagesListDialog;
