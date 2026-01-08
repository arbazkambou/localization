"use client";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel";
import { cn } from "@workspace/ui/lib/utils";
import { useEffect, useState } from "react";
import checkVerified from "@/assets/svgs/checkVerified.svg";
import SocialsButtons from "../buttons/SocialsButtons";
import Image from "next/image";
import greenStar from "@/assets/svgs/greenStar.svg";

interface PartnerReview {
  name: string;
  date?: string;
  review: string;
  rating: number;
  username?: string;
  store?: any;
  imgSrc?: any;
  title?: string;
}

interface PropsType {
  reviews: PartnerReview[];
  heading?: string;
  subheading?: string;
  showTrustpilot?: boolean;
}

function Reviews({
  reviews,
  subheading = "Trusted by 700+ eSIM Resellers Worldwide",
  heading = "Check out what our customers have to say",
  showTrustpilot = true,
}: PropsType) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const reviewsData = reviews || [];

  const avatarColors = [
    { bg: "#DAFFE0", text: "#FFFFFF" },
    { bg: "#FFF7C4", text: "#FFFFFF" },
    { bg: "#FFE1BA", text: "#FFFFFF" },
    { bg: "#78909C", text: "#FFFFFF" },
    { bg: "#B8E986", text: "#FFFFFF" },
  ];

  useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  // useEffect(() => {
  //   if (!api) {
  //     return;
  //   }
  // const interval = setInterval(() => {
  //   api.scrollNext();
  // }, 10000);
  //   return () => clearInterval(interval);
  // }, [api]);

  const StarRating = ({ rating }: { rating: number }) => {
    const getStarBoxColor = (starIndex: number, rating: number) => {
      if (rating === 5) {
        return "#219653";
      } else if (rating === 4) {
        if (starIndex < 4) {
          return "#73CF11";
        } else {
          return "#D9D9D9";
        }
      } else if (rating === 3) {
        if (starIndex < 3) {
          return "#F2C94C";
        } else {
          return "#D9D9D9";
        }
      } else if (rating === 1) {
        if (starIndex < 1) {
          return "#EB5757";
        } else {
          return "#D9D9D9";
        }
      }
      return "#D9D9D9";
    };

    return (
      <div className="flex items-start gap-[2.25px]">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="flex h-[14px] w-[14px] items-center justify-center"
            style={{ backgroundColor: getStarBoxColor(index, rating) }}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 9 9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.21875 6.97308L5.92969 6.51494L6.64453 8.84277L4.21875 6.97308ZM8.15625 3.96424H5.14453L4.21875 0.967773L3.29297 3.96424H0.28125L2.71875 5.82155L1.79297 8.81801L4.23047 6.9607L5.73047 5.82155L8.15625 3.96424Z"
                fill="white"
              />
            </svg>
          </div>
        ))}
      </div>
    );
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <section className="relative py-14 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
          <h2 className="text-center md:text-left font-montserrat text-h2-base font-600 text-foreground md:text-h2-md xl:text-h2-xl md:leading-tight">
            {heading}
          </h2>
          <div className="flex justify-center md:justify-end">
            {" "}
            <SocialsButtons />
          </div>
        </div>
      </div>

      <div className="text-center mb-5">
        <p className="flex items-center mx-auto justify-center gap-4 text-xs text-dark">
          <span className="font-700">Excellent</span>
          <span>
            <span className="font-700">4.8</span> out of 5
          </span>
          <span className="flex items-center gap-1 font-700 shrink-0">
            <Image
              src={greenStar}
              alt="Trustpilot Rating"
              height={14}
              width={13}
              sizes="auto"
              className="shrink-0 object-cover"
            />
            Trustpilot
          </span>
        </p>
      </div>

      <div className="mx-auto w-full max-w-full px-4 md:px-8 mt-8">
        <Carousel
          setApi={setApi}
          className="w-full container"
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent className=" gap-5 md:gap-5">
            {reviewsData.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">
                No reviews available yet.
              </div>
            ) : (
              reviewsData.map((item, index) => {
                const colorSet = avatarColors[index % avatarColors.length];
                const initials = getInitials(item.name);

                return (
                  <CarouselItem
                    key={index}
                    className="basis-full  md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                  >
                    <div className="flex flex-col items-start justify-between gap-5 rounded-[20px] border border-[#DFDFDF] bg-white p-6 h-full">
                      <div className="flex items-start gap-3 w-full">
                        <div
                          className="flex items-center justify-center rounded-full flex-shrink-0"
                          style={{
                            width: "40px",
                            height: "40px",
                            backgroundColor: colorSet?.bg,
                            color: colorSet?.text,
                          }}
                        >
                          <span className="text-sm text-foreground font-semibold">
                            {initials}
                          </span>
                        </div>

                        <div className="flex flex-col gap-1">
                          <h3 className="text-sm font-semibold text-foreground">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {item.date}
                          </p>
                        </div>
                      </div>

                      <div>
                        <StarRating rating={item.rating} />
                      </div>
                      <p className="text-[12px] font-300 leading-relaxed text-foreground flex-1">
                        "{item.review}"
                      </p>
                    </div>
                  </CarouselItem>
                );
              })
            )}
          </CarouselContent>

          <CarouselPrevious className="-left-12 hidden xl:flex xl:-left-16" />
          <CarouselNext className="-right-12 hidden xl:flex xl:-right-16" />
        </Carousel>

        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              className={cn(
                "h-2 w-2 rounded-full transition-all",
                current === index + 1
                  ? "w-6 bg-[#1F9B6E]"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
              onClick={() => api?.scrollTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
