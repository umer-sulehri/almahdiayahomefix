import Link from "next/link";
import {
  Droplets,
  Zap,
  Wrench,
  Settings,
  AlertTriangle,
  Home,
  ArrowRight,
} from "lucide-react";

import { getDictionary } from "@/i18n/getDictionary";

const serviceIcons = [Droplets, Zap, Wrench, Settings, AlertTriangle, Home];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: `${dict.services.pageTitle} - Al Mahdiya HomeFix`,
    description: dict.services.pageDescription,
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = dict.services;

  return (
    <>
      {/* Page Header */}
      <section className="bg-background-alt py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            {t.pageTitle}
          </h1>
          <p className="mt-4 text-text max-w-2xl mx-auto text-lg">
            {t.pageDescription}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.items.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <div
                  key={service.title}
                  className="bg-white border border-gray-100 rounded-xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-text text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-text"
                      >
                        <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground">{t.ctaTitle}</h2>
          <p className="mt-4 text-text">{t.ctaDescription}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={`/${lang}/contact`}
              className="bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-lg font-semibold transition-colors shadow-lg flex items-center gap-2"
            >
              {t.requestService} <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/966583157819"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3.5 rounded-lg font-semibold transition-all"
            >
              {dict.home.whatsappUs}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
