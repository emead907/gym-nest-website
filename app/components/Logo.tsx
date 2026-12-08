import Image from "next/image";
import logoNavy from "../images/logo-navy.svg";
import logoLime from "../images/logo-lime.svg";

/**
 * The Gym Nest horizontal logo, from the official brand files. Navy on light backgrounds;
 * `light` uses the lime version for dark backgrounds, as the brand guidelines ask.
 * To update it, replace app/images/logo-navy.svg and logo-lime.svg (keep the names).
 */
export function Logo({ light = false, preload = false, className = "h-14 w-auto sm:h-16 lg:h-[72px]" }: { light?: boolean; preload?: boolean; className?: string }) {
  return (
    <Image
      src={light ? logoLime : logoNavy}
      alt="The Gym Nest Activity Center"
      preload={preload}
      unoptimized
      className={className}
    />
  );
}
