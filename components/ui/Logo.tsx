import Image from "next/image";
import Link from "next/link";
import { clsx } from "clsx";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
}

const sizeClasses = {
  sm: "h-14 md:h-16",
  md: "h-20 md:h-24",
  lg: "h-24 md:h-28",
};

export function Logo({ className, size = "md", href = "/" }: LogoProps) {
  const image = (
    <Image
      src="/images/raxus-logo.png"
      alt="Raxus"
      width={320}
      height={96}
      priority
      className={clsx(
        "w-auto object-contain object-left transition-[filter] duration-300",
        "brightness-0 dark:brightness-100",
        sizeClasses[size],
        className
      )}
    />
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-flex shrink-0 items-center transition-opacity hover:opacity-80"
      >
        {image}
      </Link>
    );
  }

  return image;
}
