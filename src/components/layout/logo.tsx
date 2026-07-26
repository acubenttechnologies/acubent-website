import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  imageClassName?: string;
  variant?: "navbar" | "footer" | "icon";
};

export function Logo({ className, imageClassName, variant = "footer" }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${siteConfig.name} home`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={siteConfig.logo}
        alt={siteConfig.name}
        width={variant === "icon" ? 40 : 220}
        height={variant === "icon" ? 40 : 64}
        className={cn(
          variant === "navbar"
            ? "h-16 w-auto md:h-[4.5rem]"
            : variant === "icon"
              ? "h-9 w-9 md:h-10 md:w-10 object-contain"
              : "h-12 w-auto",
          imageClassName
        )}
        fetchPriority="high"
      />
    </Link>
  );
}
