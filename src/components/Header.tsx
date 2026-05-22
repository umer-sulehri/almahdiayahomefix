"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, Wrench, Globe } from "lucide-react";
import type { Dictionary } from "@/i18n/getDictionary";

interface HeaderProps {
  lang: string;
  dict: Dictionary;
}

export default function Header({ lang, dict }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = dict.nav;

  const navLinks = [
    { href: `/${lang}`, label: t.home },
    { href: `/${lang}/products`, label: t.products },
    { href: `/${lang}/services`, label: t.services },
    { href: `/${lang}/team`, label: t.team },
    { href: `/${lang}/about`, label: t.about },
    { href: `/${lang}/contact`, label: t.contact },
  ];

  const switchLocale = dict.common.switchLangCode;
  const switchLabel = dict.common.switchLang;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">
              AlMahdiya<span className="text-primary">HomeFix</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Language */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href={`/${switchLocale}`}
              className="flex items-center gap-1.5 text-sm font-medium text-text hover:text-primary transition-colors"
            >
              <Globe className="w-4 h-4" />
              {switchLabel}
            </Link>
            <a
              href="tel:+966583157819"
              className="flex items-center gap-2 text-sm font-medium text-text hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              {t.phone}
            </a>
            <Link
              href={`/${lang}/contact`}
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-md hover:shadow-lg"
            >
              {t.getQuote}
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <nav className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium text-text hover:text-primary transition-colors py-2"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`/${switchLocale}`}
              className="flex items-center gap-2 text-base font-medium text-text hover:text-primary py-2"
            >
              <Globe className="w-4 h-4" />
              {switchLabel}
            </Link>
            <Link
              href={`/${lang}/contact`}
              onClick={() => setMobileOpen(false)}
              className="block bg-primary text-white text-center px-5 py-3 rounded-lg font-semibold mt-4"
            >
              {t.getQuote}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
