import { eSimFeaturesData } from "@/constants/UIData";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

async function EsimFeatures() {
  const t = await getTranslations("HomePage.esimFeatures");
  return (
    <section className="bg-primary-light">
      <div className="container grid gap-[1.81rem] py-12 md:grid-cols-2 xl:grid-cols-4">
        <h2 className="hidden">{t("title")}</h2>
        {eSimFeaturesData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col text-primary items-center gap-5"
          >
            <div>
              <Image
                src={item.imgSrc}
                alt={t("title")}
                height={40}
                width={40}
                sizes="auto"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-center font-montserrat text-2xl font-600 text-foreground">
                {t(`features.${item.key}.title`)}
              </h3>
              <p className="text-center text-sm max-w-[270px] leading-[26px] text-foreground-light">
                {t(`features.${item.key}.description`)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EsimFeatures;
