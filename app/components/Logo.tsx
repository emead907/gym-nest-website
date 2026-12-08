import Image from "next/image";
import logoColor from "../images/logo-color.png";
import logoWhite from "../images/logo-white.png";

/**
 * The Gym Nest logo. `light` uses the white-lettered version for dark backgrounds.
 * To update it, replace app/images/logo-color.png and logo-white.png (keep the names).
 */
export function Logo({ light = false, preload = false, className = "h-14 w-auto sm:h-16 lg:h-[72px]" }: { light?: boolean; preload?: boolean; className?: string }) {
  return (
    <Image
      src={light ? logoWhite : logoColor}
      alt="The Gym Nest Activity Center"
      preload={preload}
      sizes="240px"
      className={className}
    />
  );
}
