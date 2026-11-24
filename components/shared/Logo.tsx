import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "white";
}

export function Logo({ className, variant = "default" }: LogoProps) {
  const isWhite = variant === "white";

  return (
    <Link
      href="/"
      aria-label="AFFAN Nigeria home"
      className={cn("flex items-center gap-3", className)}
    >
      <Image
        src="/images/affan-logo.jpg"
        alt=""
        width={60}
        height={60}
        priority
        className="rounded-full bg-white object-contain p-0.5"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-2xl font-bold tracking-tight",
            isWhite ? "text-white" : "text-brand-dark",
          )}
        >
          AFFAN
        </span>
        <span
          className={cn(
            "mt-1 max-w-56 text-[9px] font-bold uppercase leading-tight tracking-[0.12em]",
            isWhite ? "text-white/70" : "text-gray-600",
          )}
        >
          Association of Former Female Athletes of Nigeria
        </span>
      </span>
    </Link>
  );
}
