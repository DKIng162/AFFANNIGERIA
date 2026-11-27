"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, MapPin, Menu, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About AFFAN", href: "/about" },
  { name: "Our focus", href: "/services" },
  { name: "Stories & milestones", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-blue text-white">
      <div className="bg-brand-dark text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[10px] font-semibold tracking-wide sm:px-6 lg:px-8">
          <span className="flex items-center gap-2 text-white/80">
            <MapPin className="h-3.5 w-3.5 text-brand-gold" />
            Gudu, Abuja, Nigeria
          </span>
          <a
            href="mailto:affannigeria@gmail.com"
            className="hidden items-center gap-2 text-white/80 transition hover:text-brand-gold sm:flex"
          >
            <Mail className="h-3.5 w-3.5 text-brand-gold" />
            affannigeria@gmail.com
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo variant="white" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ml-3 inline-flex items-center gap-2 rounded-full bg-brand-dark px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-gold hover:text-brand-dark"
          >
            Get involved <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full p-2 text-white hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <nav
          className="border-t border-white/15 bg-brand-blue px-4 pb-5 pt-2 shadow-lg lg:hidden"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMenu}
                className={cn(
                  "block rounded-xl px-4 py-3 font-semibold",
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={closeMenu}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand-dark px-5 py-3 font-bold text-white transition hover:bg-brand-gold hover:text-brand-dark"
          >
            Get involved <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      )}
    </header>
  );
}
