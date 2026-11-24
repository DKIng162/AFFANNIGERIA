"use client";

import { HeartHandshake, Medal, Sparkles, UsersRound } from "lucide-react";
import { motion } from "framer-motion";

const principles = [
  {
    number: "01",
    title: "Athlete-led",
    text: "Experience earned in sport can become guidance, encouragement and a powerful example.",
    icon: Medal,
  },
  {
    number: "02",
    title: "Girl-centred",
    text: "Every girl deserves a chance to discover her strengths and imagine what comes next.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Growth-minded",
    text: "Sport can build confidence, connection and skills that travel far beyond the playing field.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Community-powered",
    text: "A strong circle of role models and allies helps make opportunity possible.",
    icon: UsersRound,
  },
];

export function CoreValues() {
  return (
    <section id="mission" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="absolute -right-24 top-0 h-72 w-72 rounded-full border-[40px] border-brand-gold/10" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-6 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              Why this work matters
            </p>
            <h2 className="max-w-md font-display text-4xl font-bold leading-tight tracking-tight text-brand-dark sm:text-5xl">
              A legacy in sport.
              <span className="text-brand-blue"> A future for her.</span>
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-gray-600 md:justify-self-end">
            The Association of Former Female Athletes of Nigeria exists to
            channel the knowledge and experience of former athletes into
            educating, empowering and mentoring young girls through sport.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group rounded-3xl border border-brand-dark/10 bg-[#fffdf8] p-6 transition hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-dark/5"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-brand-red">
                  {item.number}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-blue/10 text-brand-blue transition group-hover:bg-brand-blue group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-7 font-display text-xl font-bold text-brand-dark">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
