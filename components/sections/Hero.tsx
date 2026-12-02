"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fffdf8]">
      <div className="pointer-events-none absolute -left-48 top-0 h-[34rem] w-[34rem] rounded-full bg-brand-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-brand-blue/10 blur-3xl" />

      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-8 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-20 lg:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10 py-8"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-blue/15 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-blue shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand-red" />
            Former athletes. Future leaders.
          </div>

          <h1 className="max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-[-0.055em] text-brand-dark sm:text-6xl lg:text-[4.5rem]">
            Give her the
            <br />
            <span className="relative inline-block text-brand-blue">
              space to rise.
              <span className="absolute -bottom-1 left-0 h-2 w-full -rotate-2 bg-brand-gold/70" />
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-700 sm:text-lg">
            AFFAN brings the experience of former female athletes to a new
            generation—educating, empowering and mentoring girls through sport.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full bg-brand-blue px-6 py-4 text-sm font-bold text-white shadow-lg shadow-brand-blue/15 transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Discover AFFAN <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-full border border-brand-dark/15 bg-white px-6 py-4 text-sm font-bold text-brand-dark transition hover:border-brand-blue hover:text-brand-blue"
            >
              Our focus areas
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-brand-dark/10 pt-5 text-xs font-bold uppercase tracking-[0.12em] text-gray-600">
            <span>Sport</span>
            <span className="h-1 w-1 rounded-full bg-brand-red" />
            <span>Education</span>
            <span className="h-1 w-1 rounded-full bg-brand-red" />
            <span>Mentorship</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="relative aspect-[0.94] overflow-hidden rounded-[2rem] bg-brand-dark shadow-2xl shadow-brand-dark/15 sm:rounded-[2.5rem]">
            <Image
              src="/images/magazine/magazine-page-56-03.png"
              alt="AFFAN members gathered together outdoors in green"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 92vw, 560px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-transparent to-brand-dark/15" />
            <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-brand-dark/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-white backdrop-blur-sm sm:left-7 sm:top-7">
              A community of champions
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-8 sm:right-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                Former athletes. Future leaders.
              </p>
              <p className="mt-2 max-w-md font-display text-2xl font-bold leading-tight sm:text-3xl">
                Together, we make room for the next generation to rise.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#mission"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500 lg:flex"
      >
        Scroll to explore <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
