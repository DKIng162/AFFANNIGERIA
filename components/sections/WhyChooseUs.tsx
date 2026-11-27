import Link from "next/link";
import { ArrowRight, BookOpenCheck, Heart, Medal } from "lucide-react";

const journey = [
  {
    step: "01",
    title: "Find her place",
    text: "Sport offers a shared space to participate, try new things and build confidence.",
    icon: Medal,
  },
  {
    step: "02",
    title: "Grow with support",
    text: "Education and mentorship help turn encouragement into lasting opportunity.",
    icon: Heart,
  },
  {
    step: "03",
    title: "Shape what comes next",
    text: "With the right support, girls can imagine futures in sport and beyond it.",
    icon: BookOpenCheck,
  },
];

export function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-8">
        <div className="relative">
          <div className="absolute -left-12 -top-10 h-40 w-40 rounded-full bg-brand-gold/25" />
          <div className="relative overflow-hidden rounded-[2rem] bg-[#f2f5ed] p-8 sm:p-10">
            <div className="absolute -bottom-16 -right-10 h-60 w-60 rounded-full border-[34px] border-brand-blue/10" />
            <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              Our mission
            </p>
            <p className="relative mt-5 font-display text-3xl font-bold leading-snug tracking-tight text-brand-dark sm:text-4xl">
              Support.
              <br />
              Develop.
              <br />
              Lead.
            </p>
            <p className="relative mt-5 max-w-sm text-sm leading-7 text-gray-600">
              AFFAN&apos;s Constitution commits to mentorship, career
              transition, education, capacity-building and leadership for
              female athletes.
            </p>
            <Link
              href="/about"
              className="relative mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-blue"
            >
              Learn about AFFAN <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
            The pathway we believe in
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight text-brand-dark sm:text-5xl">
            When girls thrive,
            <span className="text-brand-blue"> everyone moves forward.</span>
          </h2>
          <div className="mt-9 space-y-3">
            {journey.map((item) => (
              <article
                key={item.step}
                className="grid grid-cols-[auto_1fr] gap-4 rounded-2xl border border-brand-dark/10 p-5 sm:grid-cols-[auto_auto_1fr] sm:items-center"
              >
                <span className="font-display text-sm font-bold text-brand-red">
                  {item.step}
                </span>
                <span className="hidden h-11 w-11 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue sm:grid">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
