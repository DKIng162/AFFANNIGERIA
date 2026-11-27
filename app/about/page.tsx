import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { Eye, HeartHandshake, Target, UsersRound } from "lucide-react";

const roles = [
  {
    title: "Advocate and represent",
    description:
      "Be a collective voice for former female athletes, champion their rights and welfare, and support their representation in sport governance.",
    icon: HeartHandshake,
  },
  {
    title: "Advance women's sport",
    description:
      "Promote the development of women's sport and increase participation by women and girls through governance, technical development and community programmes.",
    icon: UsersRound,
  },
  {
    title: "Mentor and build capacity",
    description:
      "Provide mentorship, training and career-transition support for athletes, coaches, officials and sports administrators.",
    icon: Target,
  },
  {
    title: "Safeguard and connect",
    description:
      "Promote safe, respectful and inclusive sport, while building networks and support pathways for members and partners.",
    icon: Eye,
  },
];

const objectives = [
  "Unite former female athletes across sports disciplines in Nigeria into a cohesive, respected and influential association.",
  "Recognise and celebrate the contributions and legacy of former national female athletes to Nigerian sport and society.",
  "Advocate for policies and programmes that enhance the welfare, rights and opportunities of elite female athletes during and after their sporting careers.",
  "Facilitate access to education, professional development, training, entrepreneurship and career-transition opportunities.",
  "Mobilise sponsorships, grants, donations and other lawful resources to support programmes, competitions and athlete development.",
  "Organise annual competitions, conferences, seminars, career-transition programmes, health and wellness activities and other development initiatives.",
  "Increase representation of qualified former female athletes in sports governance, administration, coaching, officiating, facility management, research and related fields.",
  "Protect female athletes from abuse, harassment, discrimination and exploitation, and promote safeguarding standards.",
  "Collaborate with stakeholders in sport, education, health, social development, government and the private sector.",
  "Provide mentorship and safeguarding services to athletes and officials through appropriate sporting institutions and stakeholders during preparation for and participation in games and competitions.",
  "Use sport to empower youth, promote peace, strengthen communities and discourage crime, violence, drug abuse and other social vices.",
  "Preserve the history, records, achievements and legacy of national female athletes.",
];

const values = [
  "Excellence",
  "Friendship and sisterhood",
  "Respect and dignity",
  "Integrity and ethical conduct",
  "Service and commitment",
  "Accountability and transparency",
  "Safeguarding and protection",
  "Leadership and empowerment",
  "Peace, unity and national development",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Former athletes. Future leaders."
        subtitle="AFFAN's constitution sets out a vision for former national female athletes and a mission spanning mentorship, career transition, education, capacity-building and leadership."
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
                AFFAN is the Association of Former Female Athletes of Nigeria.
                Its Constitution sets out the Association&apos;s vision,
                mission, roles, objectives and guiding values.
              </p>
              <p>
                The work described in the Constitution supports former,
                current and aspiring female athletes, while using sport to
                strengthen participation, leadership, wellbeing and community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <article
            id="vision"
            className="scroll-mt-32 rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gold text-brand-dark">
              <Target className="h-6 w-6" />
            </span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              Our vision · Constitution, Article 4
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              A leading and respected voice for female athletes.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">
              The Constitution’s vision is to be a leading and respected voice
              for former national female athletes and others in Nigeria,
              promoting excellence, welfare, education, leadership and
              continued contribution to sport and society. It also calls for
              an inclusive environment that recognises athletes with
              disabilities, using sport for peace and social cohesion, and
              preserving athletes’ dignity and legacy.
            </p>
          </article>

          <article
            id="mission"
            className="scroll-mt-32 rounded-3xl bg-brand-green p-8 sm:p-10"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-brand-gold">
              <Eye className="h-6 w-6" />
            </span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              Our mission · Constitution, Article 5
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Programmes that advance female athletes.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
              AFFAN’s mission is to establish structured mentorship, career
              transition, education, capacity-building and leadership
              programmes for former, current and aspiring female athletes. It
              also commits to competitions, seminars, conferences, retreats,
              networking and motivational programmes; safe sporting
              environments and advocacy against harmful practices; resilient
              communities, healthy lifestyles and positive role models; and
              partnerships that advance women in sport.
            </p>
          </article>
        </div>
      </section>

      <section id="goals" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              The Association&apos;s role
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              Goals drawn from the Constitution
            </h2>
            <p className="mt-4 text-base leading-8 text-gray-600">
              Article 8 describes AFFAN&apos;s roles. These four themes
              summarise its commitments to advocate, develop, support and
              safeguard female athletes.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role) => (
              <article
                key={role.title}
                className="rounded-3xl border border-brand-dark/10 bg-[#fffef4] p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-green/10 text-brand-green">
                  <role.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-brand-dark">
                  {role.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {role.description}
                </p>
              </article>
            ))}
          </div>

          <div id="objectives" className="mt-16 scroll-mt-32">
            <div className="mb-8 max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                Constitution · Article 9
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                Our objectives
              </h2>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {objectives.map((objective, index) => (
                <li
                  key={objective}
                  className="rounded-2xl border border-brand-dark/10 bg-white p-5"
                >
                  <span className="font-display text-sm font-bold text-brand-red">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {objective}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="values" className="bg-[#fffdf8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              Constitution · Article 6
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              AFFAN&apos;s values
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <article
                key={value}
                className="rounded-3xl border border-brand-dark/10 bg-white p-7"
              >
                <span className="font-display text-sm font-bold text-brand-red">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-brand-dark">
                  {value}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
