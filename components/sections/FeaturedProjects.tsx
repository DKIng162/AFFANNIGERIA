import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const facebookPost =
  "https://www.facebook.com/affannigeria/posts/pfbid02pQuqTT864XWnkrMcCcjp9PCChukHKerfyVBPuKyGE9AdJ1ayXnmF68i5cq7jWunrl";

export function FeaturedProjects() {
  return (
    <section className="bg-brand-dark py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-8">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
            From our community
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Sport needs women
            <span className="text-brand-gold"> at every level.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-8 text-white/65">
            From the playing field to sports leadership, women&apos;s voices help
            shape what the next generation can see and achieve.
          </p>
          <Link
            href="/projects"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-gold transition hover:gap-3"
          >
            See AFFAN&apos;s latest update <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <article className="overflow-hidden rounded-[2rem] bg-white text-brand-dark md:grid md:grid-cols-[.8fr_1.2fr]">
          <div className="relative min-h-64 md:min-h-full">
            <Image
              src="/images/affan-leadership.jpeg"
              alt="Portrait of a woman in formal attire at an AFFAN leadership event"
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent md:bg-gradient-to-r" />
          </div>
          <div className="relative p-7 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-red/10 text-brand-red">
                <span className="font-display text-lg font-bold">01</span>
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
                  AFFAN on Facebook
                </p>
                <p className="mt-1 text-xs text-gray-500">13 January 2026</p>
              </div>
            </div>
            <h3 className="mt-7 max-w-xl font-display text-2xl font-bold leading-snug sm:text-3xl">
              Celebrating women&apos;s leadership in Nigerian netball
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600">
              AFFAN shared a congratulatory post following the appointment of
              Oluwatoyin Aluko as President of the Nigeria Netball Federation.
              The update is one example of the women shaping sport beyond the
              court.
            </p>
            <a
              href={facebookPost}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Read the original post <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
