import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { impactUpdates } from "@/lib/data";

export default function ImpactPage() {
  return (
    <>
      <PageHero
        title="Stories that move sport forward."
        subtitle="News and milestones shared by AFFAN, alongside the wider movement for girls and women in sport."
        breadcrumb="Home / Impact & updates"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                Latest from AFFAN
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                Women shaping the game
              </h2>
            </div>
            <a
              href="https://www.facebook.com/affannigeria/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue"
            >
              Follow AFFAN on Facebook <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {impactUpdates.map((update) => (
              <article
                key={update.id}
                className="overflow-hidden rounded-[2rem] border border-brand-dark/10 bg-[#fffdf8]"
              >
                <div className="relative min-h-64 overflow-hidden bg-brand-dark sm:min-h-80">
                  <Image
                    src={update.image}
                    alt={update.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 via-transparent to-brand-dark/10" />
                  <span className="absolute left-7 top-7 rounded-full border border-white/30 bg-brand-dark/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm sm:left-9 sm:top-9">
                    {update.category}
                  </span>
                </div>
                <div className="p-7 sm:p-9">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
                    {update.date}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-brand-dark">
                    {update.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {update.summary}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                      href={`/projects/${update.id}`}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
                    >
                      Read the story <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={update.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-brand-blue"
                    >
                      Original post <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}

            <aside className="flex flex-col justify-center rounded-[2rem] bg-[#f3f5ef] p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                The bigger picture
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-brand-dark">
                Opportunity should continue long after the final whistle.
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-600">
                AFFAN&apos;s mission connects sporting activities with
                education, empowerment and mentorship. This site will share
                verified stories and updates as they are made available.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-blue"
              >
                Explore AFFAN&apos;s focus areas{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
