"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  className?: string;
}

export function PageHero({
  title,
  subtitle,
  breadcrumb,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-[#f3f5ef] py-16 sm:py-20",
        className,
      )}
    >
      <div className="brand-rings pointer-events-none absolute -right-36 -top-56 h-[36rem] w-[36rem] rounded-full opacity-70" />
      <div className="pointer-events-none absolute bottom-0 right-[16%] h-2 w-24 bg-brand-gold" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          {breadcrumb && (
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              {breadcrumb}
            </p>
          )}
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-brand-dark sm:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
