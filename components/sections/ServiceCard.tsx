import Link from "next/link";
import { LucideIcon, ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
}

export function ServiceCard({
  title,
  description,
  icon: Icon,
  href,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-3xl border border-brand-dark/10 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-blue/20 hover:shadow-xl hover:shadow-brand-dark/5"
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-6 font-display text-xl font-bold text-brand-dark">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">{description}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-blue">
        Learn more
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
