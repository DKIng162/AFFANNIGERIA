import {
  ArrowUpRight,
  Facebook,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";

const contacts = [
  {
    title: "Email",
    detail: "affannigeria@gmail.com",
    href: "mailto:affannigeria@gmail.com",
    action: "Write an email",
    icon: Mail,
  },
  {
    title: "Call",
    detail: "+234 803 300 0227",
    href: "tel:+2348033000227",
    action: "Call AFFAN",
    icon: Phone,
  },
  {
    title: "Vice President",
    detail: "0803 491 5564",
    href: "tel:+2348034915564",
    action: "Call Victoria Uwagba",
    icon: Phone,
  },
  {
    title: "Visit",
    detail: "Gudu district, off Oladipo Diya Road, Abuja, Nigeria",
    href: "https://www.google.com/maps/search/?api=1&query=Gudu+district+off+Oladipo+Diya+Road%2C+Abuja%2C+Nigeria",
    action: "Open directions",
    icon: MapPin,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's make the next move together."
        subtitle="Reach out to AFFAN to learn about the association, share an opportunity or start a conversation about supporting girls through sport."
        breadcrumb="Home / Contact"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                Start a conversation
              </p>
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl">
                Every connection can open a door.
              </h2>
              <p className="mt-5 text-base leading-8 text-gray-600">
                Whether you are a former athlete, a parent, a potential partner
                or someone who believes in girls&apos; opportunity, we&apos;d
                love to hear from you.
              </p>
              <a
                href="https://www.facebook.com/affannigeria/"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-brand-dark/15 px-5 py-3 text-sm font-bold text-brand-dark transition hover:border-brand-blue hover:text-brand-blue"
              >
                <Facebook className="h-4 w-4" />
                Message or follow us on Facebook
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-4">
              {contacts.map((contact) => (
                <a
                  key={contact.title}
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-3xl border border-brand-dark/10 bg-[#fffdf8] p-5 transition hover:border-brand-blue/30 hover:shadow-lg hover:shadow-brand-dark/5 sm:p-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                    <contact.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.15em] text-brand-red">
                      {contact.title}
                    </span>
                    <span className="mt-1 block text-sm font-semibold leading-6 text-brand-dark">
                      {contact.detail}
                    </span>
                    <span className="mt-1 block text-xs text-gray-500">
                      {contact.action}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-brand-blue transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
