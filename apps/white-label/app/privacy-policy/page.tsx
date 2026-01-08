import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import FooterLink from "@/components/ui/links/FooterLink";
import { ContentType, privacyPolicyData } from "@/constants/termsData";
import { seoData } from "@/lib/seo/seoConfig";
import { Card } from "@workspace/ui/components/card";
import { Metadata } from "next";
import React, { JSX } from "react";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.privacyPolicy;
}

function Page() {
  function renderContentItem(item: ContentType): JSX.Element {
    if (item.type === "text") {
      return <>{item.text}</>;
    }

    if (item.type === "bold") {
      const parts = item.text.split(":");
      return (
        <>
          {parts.map((part, index) => (
            <span key={index} className={index === 0 ? "font-semibold" : ""}>
              {index === 0 ? `${part}:` : part}
            </span>
          ))}
        </>
      );
    }

    if (item.type === "bolder") {
      return <span className="font-semibold">{item.text}</span>;
    }

    if (item.type === "link") {
      const [before, after] = item.text.split(item.linkText);
      return (
        <>
          {before}
          <FooterLink
            href={"https://yaalo.com/"}
            className="inline text-primary"
          >
            {item.linkText}
          </FooterLink>
          {after}
        </>
      );
    }

    return <></>;
  }
  return (
    <>
      <CountryRegionsHero heading="Privacy Policy" trustpilot={false} />

      <section className="container mt-16">
        <Card className="flex flex-col gap-[28px] rounded-[15px] border-0 px-[29px] py-[34px] shadow-myCard">
          {privacyPolicyData.map((item, index) => (
            <div className="flex flex-col gap-[28px]" key={`main ${index}`}>
              <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
                {item.title}
              </h2>
              {item.content.map((item, index) => (
                <p
                  key={`main-content ${index}`}
                  className="font-poppins text-base"
                >
                  {renderContentItem(item)}
                </p>
              ))}

              {item.subTitles &&
                item.subTitles.map((item, subIndex) => (
                  <React.Fragment key={`sub-title ${subIndex}`}>
                    <React.Fragment>
                      <h3
                        key={index}
                        className="font-montserrat text-body-md font-600 md:text-body-lg xl:text-h2-md"
                      >
                        {item.title}
                      </h3>
                    </React.Fragment>

                    <React.Fragment>
                      {item.content.map((contentItem, contentIndex) => (
                        <p
                          key={`subtitle-${subIndex}-content-${contentIndex}`}
                          className="font-poppins text-base"
                        >
                          {renderContentItem(contentItem)}
                        </p>
                      ))}
                    </React.Fragment>
                  </React.Fragment>
                ))}
            </div>
          ))}
        </Card>
      </section>
    </>
  );
}

export default Page;
