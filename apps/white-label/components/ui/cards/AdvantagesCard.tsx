"use client";

import Image from "next/image";
import React, { type FC, type SVGProps, isValidElement } from "react";

interface PropsType {
  icon: React.ReactNode;
  title: string;
  body: string;
}

function AdvantagesCard({ cardData }: { cardData: PropsType; index?: number }) {
  const { title, icon, body } = cardData;

  return (
    <div>
      <div className="flex h-full flex-col items-center text-center md:flex-row md:text-left md:items-start gap-[0.81rem] rounded-md border border-transparent px-6 pb-[1.88rem] pt-[2.38rem]">
        <span className="text-primary shrink-0 bg-primary/10 p-2.5 rounded-pill">
          {icon}
        </span>
        <div>
          <h3 className="font-montserrat text-xl font-medium text-foreground">
            {title}
          </h3>
          <p className="text-body-base leading-normal text-muted-foreground">
            {body.split("\n").map((item, index) => (
              <span key={index} className="block">
                {item}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdvantagesCard;
