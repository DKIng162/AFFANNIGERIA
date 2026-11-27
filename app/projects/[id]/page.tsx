import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Newspaper } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { impactUpdates } from "@/lib/data";

export default async function ImpactUpdatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const update = impactUpdates.find((item) => item.id === id);

  if (!update) {
    notFound();
  }

  return (
    <>
      <PageHero
        title={update.title}
        subtitle={update.summary}
        breadcrumb={`Home / Stories & milestones / ${update.category}`}
      />

      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative mb-10 h-72 overflow-hidden rounded-[2rem] bg-brand-dark sm:h-[28rem]">
            <Image
              src={update.image}
              alt={update.imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-top"
            />
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_300px] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-brand-red">
              <Newspaper className="h-4 w-4" />
              {update.category}
              <span className="h-1 w-1 rounded-full bg-brand-gold" />
              {update.date}
            </div>
            <div className="space-y-5 text-base leading-8 text-gray-700">
              {update.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <a
              href={update.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-4 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              Read AFFAN&apos;s original post{" "}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <aside className="h-fit rounded-3xl bg-[#f3f5ef] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
              About AFFAN
            </p>
            <p className="mt-4 text-sm leading-7 text-gray-600">
              AFFAN&apos;s Constitution sets out mentorship, career transition,
              education, capacity-building and leadership programmes for
              female athletes.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-blue"
            >
              About the association <ArrowUpRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue"
          >
            <ArrowLeft className="h-4 w-4" /> All updates
          </Link>
        </div>
      </article>
      <CTASection />
    </>
  );
}

export function generateStaticParams() {
  return impactUpdates.map((update) => ({ id: update.id }));
}
