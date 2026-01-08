import otherMob from "@/assets/images/android.png";
import compatibleSvg from "@/assets/images/compatible-main.png";
import globe from "@/assets/images/globe.svg";
import googlePixelMob from "@/assets/images/google-pixel-mob.png";
import honorMob from "@/assets/images/honor-mob.png";
import huaweiMob from "@/assets/images/huawei-mob.png";
import ipadMob from "@/assets/images/ipad.png";
import iphoneMob from "@/assets/images/iphone.png";
import motorolaMob from "@/assets/images/motorola.png";
import oppoMob from "@/assets/images/oppo-mob.png";
import samsungMob from "@/assets/images/samsung-mob.png";
import sonyMob from "@/assets/images/sony-mob.png";
import stars from "@/assets/images/stars.svg";
import users from "@/assets/images/users.png";
import xiaomiMob from "@/assets/images/xiaomi-mob.png";
import fivestars from "@/assets/svgs/5Star.svg";
import greenstar from "@/assets/svgs/greenStar.svg";
import CompatibleTable from "@/components/tables/CompatibleTable";
import Accordions from "@/components/ui/accordion/Accordions";
import CheckCompatibilityModal from "@/components/ui/dialogs/CheckCompatibilityDialog";
import FAQSection from "@/components/ui/sections/FAQsSection";
import {
  googlePixel,
  honorPhones,
  huaweiPhones,
  iPhones,
  motorolaPhones,
  motorolaPhones2,
  oppoPhones,
  oppoPhones2,
  otherPhones,
  otherPhones2,
  samsungPhones,
  sonyPhones,
  xiaomiPhones,
  xiaomiPhones2,
} from "@/constants/compatible-phones";
import { seoData } from "@/lib/seo/seoConfig";
import { Input } from "@workspace/ui/components/input";
import { Search, Smartphone } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import { esimCompatible } from "@/constants/AccordionData";

export function generateMetadata(): Metadata {
  const localizedSeo = seoData["en"];
  return localizedSeo.esimCompatible;
}

async function page() {
  return (
    <>
      {/* <ShowPromotionalBanner /> */}

      <section className="bg-primary-lightest">
        <div className="container grid place-items-center gap-y-[2.5rem] px-[1rem] py-[3.5rem]">
          {/* Content */}
          <div className="flex w-full  flex-col items-center gap-[1.5rem] text-center">
            {/* Trustpilot Row */}
            <p className="flex items-center justify-center gap-4 text-xs">
              <span className="font-700">Excellent</span>
              <span>
                <span className="font-700">4.8</span> out of 5
              </span>
              <span className="flex items-center gap-1 font-700">
                <Image
                  src={greenstar}
                  alt="Trustpilot Rating"
                  height={14}
                  width={13}
                  sizes="auto"
                />
                Trustpilot
              </span>
            </p>

            {/* Stars + Downloads */}
            <div className="flex items-center justify-center gap-4">
              <div className="relative h-[21.5px] w-[120px]">
                <Image src={fivestars} alt="5 stars rating" fill sizes="auto" />
              </div>
              <p className="text-body-sm font-700">500,000+ Downloads</p>
            </div>

            {/* Heading */}
            <h1 className="font-montserrat text-[28px] font-600 md:text-[48px]">
              Yaalo eSIM Compatible Devices
            </h1>

            {/* Search */}
            <CheckCompatibilityModal>
              <div className="relative w-full max-w-[478px]">
                <Input
                  placeholder="Search compatible phones"
                  className="w-full rounded-[1.4375rem] bg-background text-muted-foreground shadow focus-within:shadow-xl"
                  readOnly
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-primary" />
              </div>
            </CheckCompatibilityModal>
          </div>
        </div>
      </section>
      <section className="my-16 text-base">
        <div className="container flex flex-col gap-4 mb-8">
          <p>
            Since most iPhone users since iPhone 11 know about the importance of
            eSIM compatibility, many people are not aware of it. Well, we have
            narrow down all the hardwork of finding or knowing about the eSIM
            device. Yaalo eSIM works with every device that has eSIM support
            mentioned in its specs.
          </p>
          <h2 className="text-2xl font-bold text-start">
            Every eSIM-Supported Mobile Info at One Place!
          </h2>
          <p>
            If your device is on the following list, you’re all set to scan,
            install, and go.
          </p>
        </div>
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              iPhones That Support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Apple is one of the primary supporters of eSIM. The latest iPhone
              or the old XR, when it comes to travellers, Yaalo is the option.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡 Buying a Yaalo eSIM for the USA? Remember, since the iPhone
                14 launched, every iPhone in the USA is only eSIM with no other
                slots.
              </p>
            </div>
            <Image src={iphoneMob} alt="iphone" />
          </div>
          <div className="my-4 px-2">
            <ul className="grid grid-cols-2 gap-2 text-base sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5">
              {iPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* iPads section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              iPads With eSIM (Cellular Models)
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Apple’s cellular iPads make travel work easier and are perfect for
              digital nomads and frequent flyers. With Yaalo eSIM, your iPad
              connects to local 2G, 3G, 4G, or 5G networks across 200+
              destinations just by clicking.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡 All iPad models with “Wi-Fi + Cellular” and “eSIM” or “Apple
                SIM” listed in specs are compatible. Setup takes minutes! Scan
                Yaalo’s QR code under Settings → Cellular → Add eSIM.
              </p>
            </div>
            <Image src={ipadMob} alt="ipad" />
          </div>

          <div className="my-3 px-2">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 md:grid-cols-5 md:gap-4">
              <ul className="">
                <p className="mb-8 mt-2 font-semibold">iPad Pro 11inch</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 1st generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 2nd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
              </ul>
              <ul className="">
                <p className="mb-8 font-semibold">iPad Air</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> iPad Air 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="mb-8 font-semibold">iPad Mini</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="mb-8 font-semibold">iPad Pro 12.9inch</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 3rd generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 4th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 5th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 6th generation{" "}
                </li>
              </ul>

              <ul className="">
                <p className="font-semibold">iPad</p>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 7th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 8th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 9th generation{" "}
                </li>
                <li className="my-4 flex items-center gap-2">
                  <Smartphone /> 10th generation{" "}
                </li>
              </ul>
            </div>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* samsung section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Samsung Phones That Support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Samsung is the second choice worldwide and gives travellers
              flexibility with dual SIMs, powerful cameras, and now full eSIM
              freedom. Yaalo works perfectly across Samsung’s Galaxy lineup, the
              latest flagship or a foldable device.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡 There might be regional restrictions or variants that work
                differently. Always make sure to read the device specs once.
              </p>
            </div>
            <Image src={samsungMob} alt="samsung" />
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5">
              {samsungPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* google pixel section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              Google Pixel Phones That Support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              When Google came into the mobile device industry, it was sure to
              leave an impact. So, Google came up with the eSIM movement. The
              launch of the Pixel series was a game-changer, and Yaalo totally
              supports that.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡 Pixel 3a from countries in South East Asia Doesn’t support
                eSIM.
              </p>
            </div>
            <Image src={googlePixelMob} alt="google-pixel" />
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {googlePixel.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Huawei phones section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              Huawei Phones That Support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Huawei has now gathered 42% of the world market share in
              telecommunications. The world-class hardware now offers multiple
              eSIM-compatible devices. Yaalo, understand that people love
              extraordinary Huawei devices and offer full support.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡 Once installed, just uninterrupted data, powered by Yaalo’s
                best eSIM for Huawei phones.
              </p>
            </div>

            <Image src={huaweiMob} alt="huwaei" />
          </div>

          <div className="my-3 px-2">
            <ul className="grid grid-cols-1 gap-3 text-base sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4">
              {huaweiPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Oppo mob section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              Oppo Phones That Support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Oppo’s sleek flagships now bring eSIM power to travellers. Users
              demand design and performance, and Oppo confirms that they also
              get the eSIM feature with it. Yaalo welcomes Oppo Advance tech
              update.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡 Yaalo’s best travel eSIM for Oppo. Simple to set up,
                budget-friendly, and globally ready. So you can focus on
                memories, not mobile signals.
              </p>
            </div>
            <Image src={oppoMob} alt="oppo" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {oppoPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
              {oppoPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Sony Phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              Sony Phones with eSIM Support
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              With a little market share but consistent, Sony’s smartphones have
              always stood out for their cinematic screens and bold sound.
              Besides a reasonable budget, Sony Mobile phones launched
              eSIM-compatible devices that just work perfect with Yaalo eSIM.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡 Yaalo is the best eSIM for Sony phones. With Local, Regional,
                and Global eSIM data-only plans (fixed or unlimited), you can
                also select from Data+Voice+SMS eSIM plans.
              </p>
            </div>
            <Image src={sonyMob} alt="sony" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {sonyPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Xiamoi phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              Xiaomi Phones with eSIM Support
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Xiaomi’s known for pushing innovation, so they introduced
              eSIM-supported devices. With Yaalo’s best eSIM for Xiaomi phones,
              travellers get instant global data that’s both fast and
              affordable.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡 Travellers love how simple it is to buy an eSIM online. Yaalo
                makes it more adaptive with clean, reliable connectivity
                wherever you go.
              </p>
            </div>
            <Image src={xiaomiMob} alt="xiaomi" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {xiaomiPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
              {xiaomiPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Motorolla phones section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl font-semibold md:font-bold md:text-4xl">
              Motorola Phones That Support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              The first mobile manufacturer, Motorola, combines durability and
              smart design. With the eSIM feature, these devices have become an
              option for many. Yaalo knows the people's interests and offers
              full services for Motorola users.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡With Yaalo’s best travel eSIM for Motorola, you get flexible
                prepaid data plans with strong 2G/3G/4G/5G speeds.
              </p>
            </div>
            <Image src={motorolaMob} alt="motorola" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {motorolaPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
              {motorolaPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Honor Phone section */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              HONOR Phones That Support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              HONOR has stepped into the eSIM era with the same elegance it’s
              known for. Cool photography, high-resolution gaming, or battery
              backup for travel, now comes with eSIM. Yaalo+HONOR, a great
              choice for people with low budgets.
            </p>
            <div className="sm:my-4 max-w-[700px] inline-block rounded-sm bg-primary/20 px-3">
              <p className="my-1 py-1 text-primary">
                💡With the best eSIM for HONOR phones, travellers can roam
                country to country with fast 5G data. Yaalo eSIM make sure that
                they stay connected seamlessly.
              </p>
            </div>
            <Image src={honorMob} alt="honor" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {honorPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/*Other android section  */}
      <section className="my-16 text-base">
        <div className="container">
          <div className="flex flex-col items-center py-4 gap-5">
            <h2 className="text-3xl text-center font-semibold md:font-bold md:text-4xl">
              Other Android mobiles that support eSIM
            </h2>
            <p className="py-2 max-w-3xl text-center ">
              Which other Android phones support eSIM? From Surface Pro tablets
              to Sharp Aquos, from Gemini PDA to Rakuten and Honor Magic, more
              devices offer Other Android eSIM-compatible phones for seamless
              connectivity.
            </p>
            <Image src={otherMob} alt="other-mobiles" />
          </div>
          <div className="mt-6 px-2">
            <ul className="grid grid-cols-1 gap-4 text-base md:grid-cols-3 lg:grid-cols-4">
              {otherPhones.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
              {otherPhones2.map((phone, index) => (
                <li key={index} className="flex items-center gap-2 px-2">
                  <Smartphone />
                  <span>{phone}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden border-b border-grey py-10 md:block"></div>
        </div>
      </section>

      {/* Buy Esim section for small screen */}
      <div className="block md:hidden">
        <div className="mx-auto my-16 grid w-5/6 gap-x-[3rem] gap-y-[1.5rem] rounded-[0.70494rem] border px-[1.59rem] py-[2rem] xl:grid-cols-3 xl:gap-y-[2rem]">
          {/* First Block */}
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <p className="text-[1.17488rem] font-600 text-foreground/80">
                4.9
              </p>
              <Image
                className="h-auto w-auto"
                width={100}
                height={100}
                alt="4.9 rating"
                src={stars}
              />
            </div>
            <p className="mt-3 w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.41rem] text-[0.93225rem] font-500 text-primary">
              Highly Rated
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              Based on 500,000+ customer reviews
            </p>
          </div>

          {/* Second Block */}
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <Image
                className="h-auto w-auto"
                src={users}
                alt="Client reviews"
                height={100}
                width={100}
              />
            </div>
            <p className="w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.43rem] text-[0.93225rem] font-500 text-primary">
              Trusted worldwide
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              Over 1 million travelers across the globe have trusted us
            </p>
          </div>

          {/* Third Block */}
          <div className="col-span-3 flex flex-col items-center gap-3 xl:col-span-1 xl:items-start">
            <div className="flex items-center gap-2">
              <Image
                className="h-auto w-auto"
                width={45}
                height={45}
                alt="travel friendly"
                src={globe}
              />
            </div>
            <p className="mt-3 w-max rounded-[0.3995rem] bg-primary/10 px-[0.65rem] py-[0.41rem] text-[0.93225rem] font-500 text-primary">
              Travel Friendly
            </p>
            <p className="text-center text-body-base -tracking-[0.02656rem] text-foreground/80 xl:text-start">
              No swaps, global connectivity ensured
            </p>
          </div>

          {/* Bottom Call-to-Action */}
          <div className="col-span-3 flex flex-col items-center justify-center gap-3 xl:flex-row xl:justify-between">
            <p className="text-center text-[0.9225rem] font-semibold text-foreground/80 xl:text-start xl:text-body-lg">
              With Yaalo, you can save 100% on roaming fees
            </p>
            <a
              href="/destinations/"
              rel="nofollow"
              className="anchor-hover text-color"
            >
              <button className="shrink-0  rounded-pill bg-primary px-[1rem] py-[0.8rem] text-sm text-background">
                Buy eSIM
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* Supported by Smartphones */}
      <section className="my-16 text-base">
        <div className="container">
          <h2 className="pb-3 text-h2-base font-semibold text-foreground/80">
            Number of eSIMs Supported by Smartphones and Wearables
          </h2>
          <p className="py-2">
            The number of eSIMs supported by smartphones varies depending on the
            manufacturer and the specific model of the device. Most modern
            smartphones, particularly flagship models from major brands like
            Apple, Samsung, and Google, typically support at least one eSIM.
            However, some models, especially newer ones, may support more eSIMs.
            Which enables users to have separate cellular plans or numbers on
            the same device.
          </p>
          <p>
            The exact number of eSIMs supported can usually be found in the
            device's specifications. But for your convenience, We have listed
            theNumber of eSIMs supported by each device.
          </p>

          <CompatibleTable />
        </div>
      </section>

      {/* setup steps of esim */}

      <section className="my-16 text-base">
        <div className="container">
          <h2 className="py-3 font-montserrat text-h2-base font-600 md:text-h2-md xl:text-start xl:text-h2-xl">
            Set up steps of eSIMs
          </h2>
          <p className="pb-8">
            Setting up an eSIM on your iPhone is a step towards a more
            integrated tech experience. Here's a friendly guide to get you
            started.
          </p>
          <div className="container bg-primary/10 text-center">
            <p className="border-b border-grey py-2 text-primary">
              Check Compatibility
            </p>
            <p className="border-b border-grey py-2 text-primary">
              Contact your carrier to get a QR code.
            </p>
            <p className="border-b border-grey py-2 text-primary">
              Scan the QR code.
            </p>
            <p className="border-b border-grey py-2 text-primary">
              When the Cellular Plan Detected notification appears, tap it
            </p>
            <p className="border-b border-grey py-2 text-primary">
              Tap Continue, at the bottom of the screen.
            </p>
            <p className="border-b border-grey py-2 text-primary">
              Tap Add Cellular Plan. If you're asked to enter a confirmation
              code to activate the eSIM, enter the number that your carrier
              provided
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}

      <FAQSection title="Frequently asked questions">
        <Accordions accordions={esimCompatible} />
      </FAQSection>
    </>
  );
}

export default page;
