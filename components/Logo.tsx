import { AppImage as Image } from "@/components/AppImage";
import Link from "next/link";

type LogoProps = {
  className?: string;
  /** Use light artwork for dark backgrounds (header/footer). */
  variant?: "default" | "onDark";
};

export function Logo({ className = "", variant = "onDark" }: LogoProps) {
  const src =
    variant === "onDark"
      ? "/images/logos/cim-green-energy-on-dark.svg"
      : "/images/logos/cim-green-energy.svg";

  return (
    <Link href="/" className={`group inline-flex items-center ${className}`}>
      <Image
        src={src}
        alt="CIM Green Energy"
        width={147}
        height={41}
        className="h-9 w-auto sm:h-10"
        priority
        unoptimized
      />
    </Link>
  );
}
