import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { Eye, HeartHandshake, Target, UsersRound } from "lucide-react";

const commitments = [
  {
    title: "Respect every journey",
    description:
      "Girls bring different talents, ambitions and experiences. Each one deserves to be met with respect.",
    icon: HeartHandshake,
  },
  {
    title: "Make room to grow",
    description:
      "Participation, education and encouragement can help a young person see new possibilities for herself.",
    icon: Target,
  },
  {
    title: "Pass experience forward",
    description:
      "Former athletes have valuable lessons to share with girls finding their own path in sport and life.",
    icon: UsersRound,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Former athletes. Future leaders."
        subtitle="The Association of Former Female Athletes of Nigeria brings lived sporting experience into a mission to educate, empower and mentor young girls."
        breadcrumb="Home / About AFFAN"
      />

      <section id="about" className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div className="relative min-h-[310px] overflow-hidden rounded-[2rem] bg-[#f3f5ef] p-8 sm:min-h-[380px] sm:p-10">
            <div className="brand-rings absolute inset-0 opacity-80" />
            <div className="relative flex h-full flex-col justify-between">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-blue shadow-sm">
                <span className="h-2 w-2 rounded-full bg-brand-red" />
                A Nigerian association
              </span>
              <p className="max-w-sm font-display text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl">
                The power of sport,
                <span className="text-brand-blue"> carried forward.</span>
              </p>
            </div>
          </div>

          <div className="self-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              Who we are
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl">
              A community built on experience and possibility
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-gray-600">
              <p>
                AFFAN stands for the Association of Former Female Athletes of
                Nigeria. The association&apos;s stated aim is to educate,
                empower and mentor young girls through sporting activities.
              </p>
              <p>
                Its starting point is the belief that sport can do more than
                develop athletic ability. It can help create belonging,
                confidence and connections to role models—while education and
                mentorship support girls as they plan for life beyond the field
                of play.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gold text-brand-dark">
              <Target className="h-6 w-6" />
            </span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              Our mission
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Educate. Empower. Mentor.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">
              To support young girls through sporting activities, with
              education, empowerment and mentorship at the heart of the work.
            </p>
          </article>

          <article id="vision" className="rounded-3xl bg-brand-blue p-8 sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-brand-gold">
              <Eye className="h-6 w-6" />
            </span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              A future to work toward
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Girls equipped to shape their own futures.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
              AFFAN&apos;s mission points toward a future where girls can
              participate, learn, find mentors and pursue their potential in
              sport and beyond.
            </p>
          </article>
        </div>
      </section>

      <section id="values" className="bg-[#fffdf8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              How we show up
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              The values behind the work
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {commitments.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-brand-dark/10 bg-white p-7"
              >
                <item.icon className="h-7 w-7 text-brand-blue" />
                <h3 className="mt-5 font-display text-xl font-bold text-brand-dark">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
