"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Card } from "@workspace/ui/components/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@workspace/ui/components/carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";
import stepOne from "@/assets/images/stepOne.png";
import stepTwo from "@/assets/images/stepTwo.png";
import stepThree from "@/assets/images/stepThree.png";
import type { CarouselApi } from "@workspace/ui/components/carousel";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@workspace/ui/lib/utils";

interface EsimInstallationProps {
  countryName?: string;
}

export const defaultHeadings = [
  "Pick a Plan",
  "Scan & Install",
  "Connect and Travel",
];

export const defaultDescriptions = [
  "Choose your destination and select a data pack that fits your trip length and usage.",
  "Your QR code arrives instantly. One scan and your eSIM profile loads into your phone.",
  "Enjoy stable, high-speed mobile data for navigation, rides, check-ins, work calls, and streaming.",
];

const stepsImages = [stepOne, stepTwo, stepThree];

export default function EsimSteps({ countryName }: EsimInstallationProps) {
  const t = useTranslations("SharedUI.esimSteps");

  const [activeStep, setActiveStep] = useState(0);
  const carouselApi = useRef<CarouselApi | null>(null);
  const title = countryName
    ? t("titleWithCountry", { country: countryName })
    : t("title");

  const description = t("description");

  const steps = [
    {
      id: 1,
      image: stepOne,
      heading: t("steps.step1.heading"),
      description: t("steps.step1.description"),
    },
    {
      id: 2,
      image: stepTwo,
      heading: t("steps.step2.heading"),
      description: t("steps.step2.description"),
    },
    {
      id: 3,
      image: stepThree,
      heading: t("steps.step3.heading"),
      description: t("steps.step3.description"),
    },
  ];

  // const steps = stepsImages.map((image, idx) => ({
  //   id: idx + 1,
  //   image,
  //   heading: headings[idx] || defaultHeadings[idx] || "",
  //   description: descriptions[idx] || defaultDescriptions[idx],
  // }));

  const locale = useLocale();
  const isRTL = locale === "ar";

  const syncFromCarousel = () => {
    const api = carouselApi.current;
    if (!api) return;
    setActiveStep(api.selectedScrollSnap());
  };

  const handleNextStep = () => {
    const api = carouselApi.current;
    if (api) {
      api.scrollNext();
      // sync immediately (and select listener will also keep it correct)
      setActiveStep(api.selectedScrollSnap());
      return;
    }
    // fallback (desktop or if api not ready)
    const newStep = (activeStep + 1) % steps.length;
    setActiveStep(newStep);
  };

  const handlePrevStep = () => {
    const api = carouselApi.current;
    if (api) {
      api.scrollPrev();
      setActiveStep(api.selectedScrollSnap());
      return;
    }
    const newStep = (activeStep - 1 + steps.length) % steps.length;
    setActiveStep(newStep);
  };

  const handleStepClick = (index: number) => {
    const api = carouselApi.current;
    if (api) {
      api.scrollTo(index);
      setActiveStep(index);
      return;
    }
    setActiveStep(index);
  };

  return (
    <section className="bg-secondary-green/10">
      <div className="container mt-14 w-full px-4 py-8 md:py-16 lg:py-20">
        {/* Title & Description */}
        <div className="flex flex-col gap-[1.31rem]">
          <h2 className="text-center font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start">
            {title ?? "How to Activate your Smart eSIM in Under One Minute?"}
          </h2>
          <p className="text-center text-body-sm xl:max-w-[900px] text-muted-foreground md:text-body-md lg:mb-20 xl:text-start">
            {description ?? (
              <>
                A simple 3-step setup that gets you to activate your data-only
                eSIM before takeoff or at the airport before your luggage
                arrives.
              </>
            )}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Image & Dots */}
          <div className="order-1 flex flex-col items-center justify-center md:order-1 lg:order-2">
            <div className="flex items-center rounded-[20px] border bg-foreground-light/5 px-[50px] pb-0 pt-10 md:px-[100px] lg:px-[120px]">
              <div className="relative h-auto w-full max-w-[260px] overflow-hidden sm:max-w-sm md:max-w-[351px]">
                <div
                  className="transition-all duration-500 ease-out"
                  style={{
                    transform: `translateX(${isRTL ? "" : "-"}${activeStep * 100}%)`,
                  }}
                >
                  <div className="flex w-full">
                    {steps.map((step) => (
                      <div
                        key={step.id}
                        className="flex w-full shrink-0 items-center justify-center"
                      >
                        <Image
                          src={step.image || "/placeholder.svg"}
                          alt={step.heading}
                          width={271}
                          height={550}
                          className="h-auto w-full object-contain"
                          priority={step.id === 1}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step Dots */}
            <div className="mt-6 flex justify-center gap-2">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleStepClick(index)}
                  className={`rounded-full transition-all duration-300 ${
                    activeStep === index
                      ? "h-3 w-8 bg-primary"
                      : "h-3 w-3 bg-foreground/20 hover:bg-foreground/40"
                  }`}
                  aria-label={`Go to step ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Cards */}
          <div className="order-2 mx-auto hidden w-full max-w-[362px] space-y-6 md:max-w-[550px] lg:order-1 lg:-mt-16 lg:block lg:max-w-[650px]">
            {steps.map((step, index) => (
              <div
                key={step.id}
                role="button"
                tabIndex={0}
                onClick={() => handleStepClick(index)}
                onKeyDown={(e) => e.key === "Enter" && handleStepClick(index)}
              >
                <Card
                  className={`p-6 rounded-none cursor-pointer transition-all duration-300 md:p-8 ${
                    activeStep === index
                      ? "scale-105 border-l-primary bg-muted shadow-lg"
                      : "bg-secondary/5"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-all duration-300 md:h-14 md:w-14 md:text-xl ${
                        activeStep === index
                          ? "bg-primary text-background shadow-lg"
                          : "border-primary border border-grey-dark/10 bg-grey-light"
                      }`}
                    >
                      0{step.id}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`mb-2 text-lg font-semibold transition-colors duration-300 md:text-xl ${
                          activeStep === index
                            ? "text-primary"
                            : "text-foreground"
                        }`}
                      >
                        {step.heading}
                      </h3>
                      <p className="text-sm max-w-[390px] text-foreground-light md:text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="order-2 w-full lg:order-1 lg:hidden">
            <Carousel
              dir="ltr"
              opts={{ align: "start", loop: true }}
              setApi={(api) => {
                if (!api) return;

                carouselApi.current = api;

                const onSelect = () => setActiveStep(api.selectedScrollSnap());

                onSelect();
                api.on("select", onSelect);

                return () => api.off("select", onSelect);
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {steps.map((step, index) => (
                  <CarouselItem key={step.id} className="pl-2 md:pl-4">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => handleStepClick(index)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleStepClick(index)
                      }
                      className="mx-auto w-full max-w-[560px]"
                    >
                      <Card
                        className={cn(
                          "border-2 transition-all duration-300",
                          "p-4 sm:p-5 md:p-8",
                          activeStep === index
                            ? "scale-[1.02] sm:scale-105 bg-foreground-light/5 shadow-lg"
                            : "border-grey-light bg-background hover:border-primary/40 hover:shadow-md"
                        )}
                      >
                        <div className="flex items-start gap-2 ml-2 px-4 md:px-0">
                          <div
                            className={cn(
                              "shrink-0 rounded-full flex items-center justify-center font-bold",
                              "h-10 w-10 text-base sm:h-12 sm:w-12 sm:text-lg md:h-14 md:w-14 md:text-xl",
                              activeStep === index
                                ? "bg-primary text-background shadow-lg"
                                : "border-2 border-grey-dark/10 bg-grey-light"
                            )}
                          >
                            0{step.id}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3
                              className={cn(
                                "mb-1 sm:mb-2 font-semibold transition-colors duration-300",
                                "text-base sm:text-lg md:text-xl",
                                activeStep === index
                                  ? "text-primary"
                                  : "text-foreground"
                              )}
                            >
                              {step.heading}
                            </h3>

                            <p className="text-xs sm:text-sm md:text-base text-foreground-light">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            {/* Mobile Buttons */}
            <div
              className="mt-6 flex items-center justify-center gap-6"
              dir={isRTL ? "rtl" : "ltr"}
            >
              <button
                onClick={isRTL ? handleNextStep : handlePrevStep}
                aria-label="Previous Step"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-grey bg-primary shadow-sm transition hover:bg-foreground-light/10"
              >
                {isRTL ? (
                  <ChevronRight className="h-6 w-6 text-background" />
                ) : (
                  <ChevronLeft className="h-6 w-6 text-background" />
                )}
              </button>

              <button
                onClick={isRTL ? handlePrevStep : handleNextStep}
                aria-label="Next Step"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-grey bg-primary shadow-sm transition hover:bg-foreground-light/10"
              >
                {isRTL ? (
                  <ChevronLeft className="h-6 w-6 text-background" />
                ) : (
                  <ChevronRight className="h-6 w-6 text-background" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
