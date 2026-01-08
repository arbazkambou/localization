import CountryRegionsHero from "@/components/ui/heros/CountryRegionsHero";
import FooterLink from "@/components/ui/links/FooterLink";
import { ContentType, RefundPolicyData } from "@/constants/termsData";
import { seoData } from "@/lib/seo/seoConfig";
import { Card } from "@workspace/ui/components/card";
import { Metadata } from "next";
import { JSX } from "react";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"]!;
  return localizedSeo.refundPolicy;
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
      <CountryRegionsHero heading="Refund Policy" trustpilot={false} />

      <section className="container mt-16">
        <Card className="flex flex-col gap-[28px] rounded-[15px] border-0 px-[29px] py-[34px] shadow-myCard">
          <p>
            At Yaalo, we're committed to ensuring that our customers get a
            seamless and enjoyable experience. Our refund policy is designed to
            offer clarity in the rare instances where you may need to request a
            refund. Below, you'll find detailed information on our refund
            procedures and conditions.
          </p>
          {RefundPolicyData.map((item, index) => (
            <div className="flex flex-col gap-[28px]" key={`main ${index}`}>
              <h2 className="font-montserrat text-h2-base font-600 md:text-h2-md xl:text-h2-xl">
                {item.title}
              </h2>
              {/* <ul className="list-group"> */}
              {item.content.map((item, index) => (
                <li
                  key={`main-content ${index}`}
                  className="list-group-item font-poppins text-base"
                >
                  {renderContentItem(item)}
                </li>
              ))}
              {/* </ul> */}
            </div>
          ))}
        </Card>
      </section>
    </>
  );
}

export default Page;
