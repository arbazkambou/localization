import AdvantagesCard from "../cards/AdvantagesCard";
import { getCardsData } from "@/constants/UIData";

function EsimAdvantages({ countryName }: { countryName: string }) {
    const cardsData = getCardsData(countryName);


  return (
    <section className="container mt-16">
      <h2 className="text-center font-montserrat text-h2-base font-600 text-foreground md:text-h2-md xl:text-start xl:text-h2-xl">
       What advantages does Yaalo bring for the <br className="hidden xl:block" />
        {countryName} travel eSIM?

      </h2>

      <div className="mt-[3.69rem] grid gap-x-[4rem] gap-y-[4rem] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
        {cardsData.map((item, index) => (
          <AdvantagesCard key={index} cardData={item} />
        ))}
      </div>
    </section>
  );
}

export default EsimAdvantages;
