"use client";

import { Gift, Scale, Smartphone } from "lucide-react";

function WhyRegionalEsim() {
  const whyChooseCardsData = [
    {
      icon: <Scale className="h-10 w-10" />,
      title: "Flexible & Budget-Friendly Plans",
      body: "Yaalo offers regional prepaid eSIM plans starting at just $2.51. You have the freedom to choose your data size and duration. Stay online for a weekend, a month, or the whole season.",
    },
    {
      icon: <Smartphone className="h-10 w-10" />,
      title: "Seamless App Experience",
      body: "One app, multiple regions, zero complications. The Yaalo App lets you activate your regional eSIM instantly, check usage in real time, and top up your data with a few quick taps. ",
    },
    {
      icon: <Gift className="h-10 w-10" />,
      title: "Exclusive Travel Perks",
      body: "Yaalo believes good connectivity should come with good surprises. Enjoy bonus data, free call minutes, and special regional offers available across 200+ destinations.",
    },
  ];
  return (
    <section className="mt-16 rounded-none bg-secondary px-4 py-8 sm:p-12">
      <div className="container flex flex-col gap-6">
        <div className="flex flex-col gap-6">
          <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
            Why Choose Yaalo eSIM for Regional ventures?          </h2>
          <p className="opacity-80">
            Smart travellers and businesses around the world trust Yaalo for one simple reason: it just works. Instant Activation, no roaming nightmares, just fast, flexible, and affordable connectivity wherever your journey takes you.
          </p>
          <h3 className="font-700 opacity-80">Here is why Yaalo stands out:</h3>
        </div>

        <div className="mt-[3.25rem] grid place-content-center gap-12 md:grid-cols-2 xl:grid-cols-3 xl:gap-24">
          {whyChooseCardsData.map((item, index) => (
            <div className="flex flex-col gap-6" key={index}>
              <span>{item.icon}</span>
              <p className="text-lg font-600">{item.title}</p>
              <p className="text-lg opacity-80">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyRegionalEsim;
