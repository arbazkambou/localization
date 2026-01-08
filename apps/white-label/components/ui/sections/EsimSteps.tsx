// "use client";

// import { useState, useRef } from "react";
// import Image from "next/image";
// import { Card } from "@workspace/ui/components/card";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
// } from "@workspace/ui/components/carousel";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import stepOne from "@/assets/images/stepOne.png";
// import stepTwo from "@/assets/images/stepTwo.png";
// import stepThree from "@/assets/images/stepThree.png";
// import type { CarouselApi } from "@workspace/ui/components/carousel";

// interface EsimInstallationProps {
//   headings?: string[];
//   descriptions?: string[];
//   title?: string;
//   description?: string;
// }

// export const defaultHeadings = [
//   "Grab Your Plan",
//   "Install Your eSIM",
//   " Land and Connect",
// ];

// export const defaultDescriptions = [
//   "Choose your destination and data size ",
//   "Scan the QR code or manually enter it through your settings",
//   "Touch down, turn on data. Enjoy Yaalo connectivity",
// ];

// const stepsImages = [stepOne, stepTwo, stepThree];

// export default function EsimSteps({
//   title,
//   description,
//   headings = defaultHeadings,
//   descriptions = defaultDescriptions,
// }: EsimInstallationProps) {
//   const [activeStep, setActiveStep] = useState(0);
//   const carouselApi = useRef<CarouselApi | null>(null);

//   const steps = stepsImages.map((image, idx) => ({
//     id: idx + 1,
//     image,
//     heading: headings[idx] || defaultHeadings[idx] || "",
//     description: descriptions[idx] || defaultDescriptions[idx],
//   }));

//   const handleNextStep = () => {
//     const newStep = (activeStep + 1) % steps.length;
//     setActiveStep(newStep);
//     carouselApi.current?.scrollTo(newStep);
//   };

//   const handlePrevStep = () => {
//     const newStep = (activeStep - 1 + steps.length) % steps.length;
//     setActiveStep(newStep);
//     carouselApi.current?.scrollTo(newStep);
//   };

//   const handleStepClick = (index: number) => {
//     setActiveStep(index);
//     carouselApi.current?.scrollTo(index);
//   };

//   const handleCarouselChange = (api: CarouselApi) => {
//     if (!api) return;
//     setActiveStep(api.selectedScrollSnap());
//   };

//   return (
//     <section className="bg-primary-light">
//       <div className="container  mt-14 w-full px-4 py-8 md:py-16 lg:py-20">
//         {/* Title & Description */}
//         <div className="flex flex-col gap-[1.31rem]">
//           <h2 className="text-center font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start xl:text-h2-xl">
//             {title ??
//               "How Yaalo eSIM Works? (Spoiler: It’s Ridiculously Simple)"}
//           </h2>
//           <p className="text-center text-body-sm text-muted-foreground md:text-body-md xl:text-start">
//             {description ?? (
//               <>
//                 Users often assume that technical processes are complex. But
//                 activating Yaalo eSIM is like 1, 2, 3 and connected!
//               </>
//             )}
//           </p>
//         </div>

//         <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
//           {/* Image & Dots */}
//           <div className="order-1 flex flex-col items-center justify-center md:order-1 lg:order-2">
//             <div className="flex items-center rounded-[20px] border bg-foreground-light/5 px-[50px] pb-0 pt-10 md:px-[100px] lg:px-[120px]">
//               <div className="relative h-auto w-full max-w-[260px] overflow-hidden sm:max-w-sm md:max-w-[351px]">
//                 <div
//                   className="transition-all duration-500 ease-out"
//                   style={{ transform: `translateX(-${activeStep * 100}%)` }}
//                 >
//                   <div className="flex w-full">
//                     {steps.map((step) => (
//                       <div
//                         key={step.id}
//                         className="flex w-full shrink-0 items-center justify-center"
//                       >
//                         <Image
//                           src={step.image || "/placeholder.svg"}
//                           alt={step.heading}
//                           width={271}
//                           height={550}
//                           className="h-auto w-full object-contain"
//                           priority={step.id === 1}
//                         />
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Step Dots */}
//             <div className="mt-6 flex justify-center gap-2">
//               {steps.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => handleStepClick(index)}
//                   className={`rounded-full transition-all duration-300 ${
//                     activeStep === index
//                       ? "h-3 w-8 bg-primary"
//                       : "h-3 w-3 bg-foreground/20 hover:bg-foreground/40"
//                   }`}
//                   aria-label={`Go to step ${index + 1}`}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* Desktop Cards */}
//           <div className="order-2 mx-auto hidden w-full max-w-[362px] space-y-6 md:max-w-[550px] lg:order-1 lg:-mt-16 lg:block lg:max-w-[650px]">
//             {steps.map((step, index) => (
//               <div
//                 key={step.id}
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => handleStepClick(index)}
//                 onKeyDown={(e) => e.key === "Enter" && handleStepClick(index)}
//               >
//                 <Card
//                   className={`p-6 rounded-none cursor-pointer transition-all duration-300 md:p-8 ${
//                     activeStep === index
//                       ? "scale-105 border-l-primary bg-foreground-light/5 shadow-lg"
//                       : "bg-secondary/5"
//                   }`}
//                 >
//                   <div className="flex items-start gap-4">
//                     <div
//                       className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-all duration-300 md:h-14 md:w-14 md:text-xl ${
//                         activeStep === index
//                           ? "bg-primary text-background shadow-lg"
//                           : "border-primary border border-grey-dark/10 bg-grey-light"
//                       }`}
//                     >
//                       0{step.id}
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <h3
//                         className={`mb-2 text-lg font-semibold transition-colors duration-300 md:text-xl ${
//                           activeStep === index
//                             ? "text-primary"
//                             : "text-foreground"
//                         }`}
//                       >
//                         {step.heading}
//                       </h3>
//                       <p className="text-sm max-w-[390px] text-foreground-light md:text-base">
//                         {step.description}
//                       </p>
//                     </div>
//                   </div>
//                 </Card>
//               </div>
//             ))}
//           </div>

//           {/* Mobile Carousel */}
//           <div className="order-2 w-full lg:order-1 lg:hidden">
//             <Carousel
//               opts={{ align: "start", loop: true }}
//               setApi={(api) => {
//                 if (!api) return;

//                 carouselApi.current = api;

//                 const onSelect = () => {
//                   setActiveStep(api.selectedScrollSnap());
//                 };

//                 onSelect();
//                 api.on("select", onSelect);

//                 return () => {
//                   api.off("select", onSelect);
//                 };
//               }}
//               className="w-full"
//             >
//               <CarouselContent className="-ml-2 md:-ml-4">
//                 {steps.map((step, index) => (
//                   <CarouselItem key={step.id} className="pl-2 md:pl-4">
//                     <div
//                       role="button"
//                       tabIndex={0}
//                       onClick={() => handleStepClick(index)}
//                       onKeyDown={(e) =>
//                         e.key === "Enter" && handleStepClick(index)
//                       }
//                       className="mx-auto w-full max-w-[560px]"
//                     >
//                       <Card
//                         className={`border-2 p-6 transition-all duration-300 md:p-8 ${
//                           activeStep === index
//                             ? "scale-105 bg-foreground-light/5 shadow-lg"
//                             : "border-grey-light bg-background hover:border-primary/40 hover:shadow-md"
//                         }`}
//                       >
//                         <div className="flex items-start gap-4">
//                           <div
//                             className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-all duration-300 md:h-14 md:w-14 md:text-xl ${
//                               activeStep === index
//                                 ? "bg-primary text-background shadow-lg"
//                                 : "border-2 border-grey-dark/10 bg-grey-light"
//                             }`}
//                           >
//                             0{step.id}
//                           </div>

//                           <div className="min-w-0 flex-1">
//                             <h3
//                               className={`mb-2 text-lg font-semibold transition-colors duration-300 md:text-xl ${
//                                 activeStep === index
//                                   ? "text-primary"
//                                   : "text-foreground"
//                               }`}
//                             >
//                               {step.heading}
//                             </h3>
//                             <p className="text-sm text-foreground-light md:text-base">
//                               {step.description}
//                             </p>
//                           </div>
//                         </div>
//                       </Card>
//                     </div>
//                   </CarouselItem>
//                 ))}
//               </CarouselContent>
//             </Carousel>

//             {/* Mobile Buttons */}
//             <div className="mt-6 flex items-center justify-center gap-6">
//               <button
//                 onClick={handlePrevStep}
//                 aria-label="Previous Step"
//                 className="flex h-10 w-10 items-center justify-center rounded-full border border-grey bg-primary shadow-sm transition hover:bg-foreground-light/10"
//               >
//                 <ChevronLeft className="h-6 w-6 text-background" />
//               </button>
//               <button
//                 onClick={handleNextStep}
//                 aria-label="Next Step"
//                 className="flex h-10 w-10 bg-primary items-center justify-center rounded-full border border-grey shadow-sm transition hover:bg-foreground-light/10"
//               >
//                 <ChevronRight className="h-6 w-6 text-background" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";


import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@workspace/ui/components/carousel';
import { Card } from '@workspace/ui/components/card';
import stepOne from "@/assets/images/step1.png";
import stepTwo from "@/assets/images/step2.png";
import stepThree from "@/assets/images/step3.png";

interface EsimInstallationProps {
  title?: string;
  description?: string;
}

const steps = [
  {
    id: 1,
    title: "Buy a data plan",
    description: "Search for your destination and explore available eSIM plans designed for your needs.",
    image: stepOne,
  },
  {
    id: 2,
    title: "Install the eSIM",
    description: "Install your eSIM quickly using a simple QR code. No physical SIM or store visit required.",
    image: stepTwo,
  },
  {
    id: 3,
    title: "Activate your plan",
    description: "Stay in control of when your plan begins. Enjoy flexibility without wasting unused data.",
    image: stepThree,
  },
];

export default function EsimSteps({ title, description }: EsimInstallationProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!api) return;

    // Set initial active step
    setActiveStep(api.selectedScrollSnap());

    // Listen to carousel changes (swipe, built-in buttons, etc.)
    api.on("select", () => {
      setActiveStep(api.selectedScrollSnap());
    });
  }, [api]);

  const handleStepClick = (index: number) => {
    api?.scrollTo(index);
  };

  return (
    <section className="bg-background py-16">
      <div className="container">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-[1.31rem]">
          <h2 className="text-center font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start xl:text-h2-xl">
            {title ?? "How Yaalo eSIM Works? (Spoiler: It’s Ridiculously Simple)"}
          </h2>
          <p className="text-center text-body-sm text-muted-foreground md:text-body-md xl:text-start">
            {description ?? (
              <>
                Users often assume that technical processes are complex.
                <br />
                But activating Yaalo eSIM is like 1, 2, 3 and connected!
              </>
            )}
          </p>
        </div>

        {/* Mobile + Tablet */}
        <div className="relative xl:hidden">
          <Carousel setApi={setApi}>
            <CarouselContent>
              {steps.map((step) => (
                <CarouselItem key={step.id} className="basis-full">
                  <div className="px-0 md:px-12">
                    <Card className="mx-[50px] rounded-3xl bg-foreground-light/5 p-6">
                      <div className="flex flex-col gap-3">
                        <h3 className="flex items-center gap-3 text-xl font-semibold">
                          <span className="text-[35px] text-muted-foreground">
                            {step.id}
                          </span>
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {step.description}
                        </p>
                        <div className="flex justify-center">
                          <Image
                            src={step.image}
                            alt={step.title}
                            className="w-full h-auto"
                            priority
                          />
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation buttons (use built-in ones without custom onClick) */}
            <div className="hidden md:block">
              <CarouselPrevious className="left-2 md:left-3 top-1/2 -translate-y-1/2" />
              <CarouselNext className="right-2 md:right-3 top-1/2 -translate-y-1/2" />
            </div>

            <div className="mt-6 flex justify-center gap-4 md:hidden">
              <CarouselPrevious className="static" />
              <CarouselNext className="static" />
            </div>
          </Carousel>
        </div>

        {/* Progress Dots (for mobile + tablet) */}
        <div className="mt-6 hidden md:flex xl:hidden justify-center gap-2">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => handleStepClick(index)}
              className={`rounded-full transition-all duration-300 ${
                activeStep === index
                  ? "h-3 w-8 bg-black"
                  : "h-3 w-3 bg-foreground/20 hover:bg-foreground/40"
              }`}
              aria-label={`Go to step ${index + 1}`}
            />
          ))}
        </div>

        {/* Desktop (static grid) */}
        <div className="hidden xl:grid xl:grid-cols-3 xl:gap-6">
          {steps.map((step) => (
            <Card key={step.id} className="rounded-3xl bg-foreground-light/5 p-6">
              <div className="flex h-full flex-col gap-3">
                <h3 className="flex items-center gap-3 text-xl font-semibold">
                  <span className="text-[35px] text-muted-foreground">{step.id}</span>
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                <div className="flex justify-center">
                  <Image
                    src={step.image}
                    alt={step.title}
                    className="w-full h-auto"
                    priority
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
