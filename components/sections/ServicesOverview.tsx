"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  HeartHandshake,
  Medal,
  MicVocal,
} from "lucide-react";
import { motion } from "framer-motion";
import { ServiceCard } from "./ServiceCard";

const focusAreas = [
  {
    title: "Sport & participation",
    description:
      "Use sporting activities as a welcoming way for girls to build skills, confidence and connection.",
    icon: Medal,
    href: "/services#sport",
  },
  {
    title: "Education",
    description:
      "Champion learning as an essential part of every girl's opportunity and long-term wellbeing.",
    icon: BookOpenCheck,
    href: "/services#education",
  },
  {
    title: "Mentorship",
    description:
      "Connect younger girls with the insight and encouragement of women who have navigated sport.",
    icon: HeartHandshake,
    href: "/services#mentorship",
  },
  {
    title: "Empowerment",
    description:
      "Encourage girls to find their voice, recognise their strengths and shape their own futures.",
    icon: MicVocal,
    href: "/services#empowerment",
  },
];

export function ServicesOverview() {
  return (
    <section id="focus-areas" className="bg-[#f4f6ef] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              Our focus
            </p>
            <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-brand-dark sm:text-5xl">
              More than a game.
              <span className="text-brand-blue"> A world of possibility.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
              AFFAN&apos;s Constitution calls for mentorship, career
              transition, education, capacity-building and leadership
              programmes for female athletes.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 self-start text-sm font-bold text-brand-blue transition hover:gap-3 md:self-auto"
          >
            Explore our focus areas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <ServiceCard {...area} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
