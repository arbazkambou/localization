"use client";
import { whyeSimCardsData } from "@/constants/UIData";
import PrimaryButton from "../buttons/PrimaryButton";
import AdvantagesCard from "../cards/AdvantagesCard";

function WhyEsim() {
  return (
    <section className="container mt-16 bg-background">
      <div className="flex flex-col gap-[1.31rem] xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h2 className="text-center font-montserrat text-h2-base font-600 text-foreground md:text-h2-md xl:text-start xl:text-h2-xl">
            Why Are Travellers Switching to Yaalo?
          </h2>
          <p className="mt-[1.31rem] text-center text-body-sm text-muted-foreground md:text-body-md xl:text-start">
            Because of zero roaming fees and international travel eSIM for 200+
            destinations, Yaalo is the best choice.
          </p>
        </div>
        <div className="flex items-center justify-center mt-4">
          <PrimaryButton
            href="/destinations/"
            variant="link"
            className="bg-primary text-background cursor-pointer hover:text-foreground hover:bg-background"
          >
            Show Me eSlM Plans
          </PrimaryButton>
        </div>
      </div>
      <div className="mt-[3.69rem] grid gap-16 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
        {whyeSimCardsData.map((item, index) => (
          <AdvantagesCard cardData={item} key={index} index={index} />
        ))}
      </div>
    </section>
  );
}

export default WhyEsim;
