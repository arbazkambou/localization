import Image from "next/image";
import Link from "next/link";
import appleLink from "@/assets/svgs/apple-store.svg";
import playLink from "@/assets/svgs/g-play.svg";

function SmallSocialsButtons() {
  return (
    <div className="flex items-center gap-2">
      <Link
        href={
          "https://play.google.com/store/apps/details?id=com.activatewireless.app.yaalo"
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="relative h-[50px] w-20 transition-all hover:opacity-80 xl:h-[45px] xl:w-20">
          <Image src={playLink} fill alt="Yaalo android app" sizes="auto" />
        </div>
      </Link>
      <Link
        href={"https://apps.apple.com/app/id6753675047"}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="relative h-[50px] w-20 transition-all hover:opacity-80 xl:h-[45px] xl:w-20">
          <Image src={appleLink} fill alt="Yaalo ios app" sizes="auto" />
        </div>
      </Link>
    </div>
  );
}

export default SmallSocialsButtons;
