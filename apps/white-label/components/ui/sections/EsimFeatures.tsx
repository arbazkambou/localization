import { eSimFeaturesData } from "@/constants/UIData";
import { Card } from "@workspace/ui/components/card";
import Image from "next/image";

function EsimFeatures() {
  return (
    <section >
      <div className="container grid gap-[1.81rem] py-12 md:grid-cols-2 xl:grid-cols-4">
        <h2 className="hidden">
          Buy Prepaid eSIMs Online for International Travel with Affordable
          Carrier
        </h2>
        {eSimFeaturesData.map((item, index) => (
         <Card key={index} className="p-6 rounded-3xl card-elevation bg-white">
           <div key={index} className="flex flex-col items-center gap-5">
            <div className="bg-primary-light p-2 rounded">
              <Image
                src={item.imgSrc}
                alt={item.title}
                height={40}
                width={40}
                sizes="auto"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-center font-montserrat text-2xl font-600 text-foreground">
                {item.title}
              </h3>
              <p className="text-center text-sm text-foreground-light max-w-[300px]">
                {item.body}
              </p>
            </div>
          </div>
         </Card>
        ))}
      </div>
    </section>
  );
}

export default EsimFeatures;
