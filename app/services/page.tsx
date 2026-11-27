import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import {
  ArrowUpRight,
  BookOpenCheck,
  HeartHandshake,
  Medal,
  MicVocal,
} from "lucide-react";

const focusAreas = [
  {
    id: "sport",
    number: "01",
    title: "Sport & participation",
    icon: Medal,
    summary: "A starting line for confidence, connection and discovery.",
    description:
      "AFFAN's Constitution calls for competitions and initiatives that increase women's and girls' participation in sport and advance athlete development.",
  },
  {
    id: "education",
    number: "02",
    title: "Education",
    icon: BookOpenCheck,
    summary: "Learning that travels with her, on and off the field.",
    description:
      "The Constitution includes education, capacity-building and leadership programmes, alongside access to professional development, training, entrepreneurship and career transition.",
  },
  {
    id: "mentorship",
    number: "03",
    title: "Mentorship",
    icon: HeartHandshake,
    summary: "Experience shared. Possibility made visible.",
    description:
      "AFFAN's mission includes structured mentorship for former, current and aspiring female athletes, and its roles include guidance for current and emerging athletes.",
  },
  {
    id: "empowerment",
    number: "04",
    title: "Empowerment",
    icon: MicVocal,
    summary: "Helping girls recognise their strengths and use their voice.",
    description:
      "The Constitution calls for women's representation in sport governance and leadership, and for using sport to empower youth and strengthen communities.",
  },
];

const pathway = [
  ["01", "Welcome", "Make participation accessible and create a supportive space."],
  ["02", "Encourage", "Use sport to nurture skills, confidence and connection."],
  ["03", "Support", "Bring learning and mentorship into a girl's journey."],
  ["04", "Look ahead", "Help her explore opportunities in sport and beyond."],
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Sport is the beginning, not the boundary."
        subtitle="AFFAN's Constitution sets out programmes and objectives for former, current and aspiring female athletes, alongside wider goals for women, girls and communities through sport."
        breadcrumb="Home / Our focus"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              Four connected ideas
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              A whole-person approach to opportunity
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {focusAreas.map((area) => (
              <article
                key={area.id}
                id={area.id}
                className="scroll-mt-32 rounded-3xl border border-brand-dark/10 bg-[#fffdf8] p-7 sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-blue/10 text-brand-blue">
                    <area.icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-sm font-bold text-brand-red">
                    {area.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-brand-dark">
                  {area.title}
                </h3>
                <p className="mt-2 font-semibold text-brand-blue">
                  {area.summary}
                </p>
                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3f5ef] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              A pathway to imagine
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              Opportunity grows one step at a time
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pathway.map(([number, title, description]) => (
              <article
                key={number}
                className="rounded-3xl bg-white p-6 shadow-sm shadow-brand-dark/5"
              >
                <p className="font-display text-sm font-bold text-brand-red">
                  {number}
                </p>
                <h3 className="mt-5 font-display text-xl font-bold text-brand-dark">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <a
            href="https://www.facebook.com/affannigeria/"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-blue"
          >
            Follow AFFAN&apos;s updates <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <CTASection />
    </>
  );
}
