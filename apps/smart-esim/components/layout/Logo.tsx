import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/svgs/logoSvg.svg";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center">
      <Image
        src={logo}
        alt="Logo"
        width={150}
        height={35}
        className="w-auto h-[35px] object-cover"
      />
    </Link>
  );
}
