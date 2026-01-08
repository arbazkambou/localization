"use client";

import Accordions from "@/components/ui/accordion/Accordions";

function PagesMeta({
  features,
  countryName,
  description,
  technicalSpecs,
}: {
  countryName: string;
  features: string;
  technicalSpecs: string;
  description: string;
}) {
  const accordionsData = [
    {
      title: "Feature",
      body: (
        <div>
          <h2 className="text-h2-base font-500 text-foreground-light">
            {countryName} eSIM Key Features
          </h2>
          <div className="custom-list text-body-base -tracking-[0.04rem] text-muted-foreground">
            <div dangerouslySetInnerHTML={{ __html: features }} />
          </div>
        </div>
      ),
    },
    {
      title: "Description",
      body: (
        <div>
          <h2 className="text-h2-base font-500 text-foreground-light">
            About Yaalo's {countryName} eSIM
          </h2>
          <div className="custom-list text-body-base -tracking-[0.04rem] text-muted-foreground">
            <div dangerouslySetInnerHTML={{ __html: description }} />
          </div>
        </div>
      ),
    },
    {
      title: "Technical Specs",
      body: (
        <div>
          <h2 className="text-h2-base font-500 text-foreground-light">
            Our Virtual SIM Specifications
          </h2>
          <div className="custom-list text-body-base -tracking-[0.04rem] text-muted-foreground">
            <div dangerouslySetInnerHTML={{ __html: technicalSpecs }} />
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <Accordions accordions={accordionsData} />
    </>
  );
}

export default PagesMeta;
