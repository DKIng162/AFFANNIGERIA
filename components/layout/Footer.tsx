import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/shared/Logo";

const links = [
  { name: "About AFFAN", href: "/about" },
  { name: "Our focus", href: "/services" },
  { name: "Stories & milestones", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_1fr] lg:px-8">
        <div className="space-y-6">
          <Logo variant="white" />
          <p className="max-w-md text-sm leading-7 text-white/65">
            Former female athletes, working to advance sport through
            mentorship, education, leadership and opportunity.
          </p>
          <a
            href="https://www.facebook.com/affannigeria/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-gold hover:text-white"
          >
            Follow AFFAN on Facebook <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div>
          <h2 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-brand-gold">
            Explore
          </h2>
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-brand-gold">
            Get in touch
          </h2>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
              <span>Gudu district, off Oladipo Diya Road, Abuja, Nigeria</span>
            </li>
            <li>
              <a
                href="tel:+2348033000227"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone className="h-4 w-4 text-brand-gold" />
                +234 803 300 0227
              </a>
            </li>
            <li>
              <a
                href="tel:+2348034915564"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone className="h-4 w-4 text-brand-gold" />
                <span>
                  0803 491 5564
                  <span className="block text-xs text-white/50">
                    Victoria Uwagba - Vice President
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="mailto:affannigeria@gmail.com"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand-gold" />
                affannigeria@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/50 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} AFFAN Nigeria. All rights reserved.</p>
          <p>Sport. Opportunity. A future of her own.</p>
        </div>
      </div>
    </footer>
  );
}
