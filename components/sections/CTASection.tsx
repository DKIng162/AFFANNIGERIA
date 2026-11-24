import Link from "next/link";
import { ArrowRight, Facebook } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-brand-blue py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border-[60px] border-white/10" />
      <div className="pointer-events-none absolute -bottom-48 left-[-6rem] h-96 w-96 rounded-full bg-brand-gold/20 blur-3xl" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
            Be part of her next chapter
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Her future is a team effort.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
            Connect with AFFAN to learn more about the association&apos;s work,
            share an opportunity or explore how you can support girls through
            sport.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-6 py-4 text-sm font-bold text-brand-dark transition hover:bg-white"
          >
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://www.facebook.com/affannigeria/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
          >
            <Facebook className="h-4 w-4" />
            Follow AFFAN
          </a>
        </div>
      </div>
    </section>
  );
}
