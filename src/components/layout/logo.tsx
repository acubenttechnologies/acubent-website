import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  imageClassName?: string;
  variant?: "navbar" | "footer" | "icon";
};

function getLogoImageClassName(
  variant: LogoProps["variant"],
  imageClassName?: string
) {
  return cn(
    variant === "navbar"
      ? "h-[4.5rem] w-auto md:h-[5.25rem]"
      : variant === "icon"
        ? "h-9 w-9 md:h-10 md:w-10 object-contain"
        : "h-12 w-auto",
    imageClassName
  );
}

export function Logo({ className, imageClassName, variant = "footer" }: LogoProps) {
  const imageClass = getLogoImageClassName(variant, imageClassName);
  const width = variant === "icon" ? 40 : 220;
  const height = variant === "icon" ? 40 : 64;

  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${siteConfig.name} home`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteConfig.logoLight}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        className={cn(imageClass, "dark:hidden")}
        fetchPriority="high"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteConfig.logo}
        alt={siteConfig.name}
        width={width}
        height={height}
        className={cn(imageClass, "hidden dark:block")}
        fetchPriority="high"
      />
    </Link>
  );
}
