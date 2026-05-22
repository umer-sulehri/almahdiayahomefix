import Link from "next/link";
import {
  Wrench,
  Zap,
  Droplets,
  Shield,
  Star,
  ArrowRight,
  Phone,
  CheckCircle,
} from "lucide-react";

import { getDictionary } from "@/i18n/getDictionary";

const serviceIcons = [Droplets, Zap, Wrench, Shield];

const productImages = [
  "https://placehold.co/400x300/e2e8f0/475569?text=Pipe+Set",
  "https://placehold.co/400x300/e2e8f0/475569?text=Switch+Panel",
  "https://placehold.co/400x300/e2e8f0/475569?text=Tool+Kit",
  "https://placehold.co/400x300/e2e8f0/475569?text=LED+Lights",
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = dict.home;

  const services = dict.services.items.slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-background-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                {t.badge}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                {t.heroTitle}{" "}
                <span className="text-primary">{t.heroHighlight}</span>{" "}
                {t.heroTitleEnd}
              </h1>
              <p className="mt-6 text-lg text-text leading-relaxed max-w-lg">
                {t.heroDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={`/${lang}/services`}
                  className="bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
                >
                  {t.ourServices}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+966583157819"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3.5 rounded-lg font-semibold transition-all flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  {t.callNow}
                </a>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-text">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  {t.licensedTechnicians}
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  {t.support247}
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://placehold.co/600x500/2563EB/ffffff?text=Home+Services"
                alt="Home Services"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t.servicesTitle}
            </h2>
            <p className="mt-4 text-text max-w-2xl mx-auto">
              {t.servicesDescription}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <div
                  key={service.title}
                  className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-text">
                    {service.description.slice(0, 60)}...
                  </p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link
              href={`/${lang}/services`}
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              {t.viewAllServices} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-background-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t.featuredProductsTitle}
            </h2>
            <p className="mt-4 text-text max-w-2xl mx-auto">
              {t.featuredProductsDescription}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.products.items.slice(0, 4).map((product, i) => (
              <div
                key={product.name}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="overflow-hidden">
                  <img
                    src={productImages[i]}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-medium text-accent uppercase tracking-wide">
                    {product.category}
                  </span>
                  <h3 className="font-semibold text-foreground mt-1">
                    {product.name}
                  </h3>
                  <button className="mt-3 text-sm text-primary font-medium hover:underline">
                    {t.inquireNow}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href={`/${lang}/products`}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md"
            >
              {t.viewAllProducts} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t.whyChooseTitle}
            </h2>
            <p className="mt-4 text-text max-w-2xl mx-auto">
              {t.whyChooseDescription}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.whyChoose.map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-semibold text-lg text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-text text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-background-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {t.testimonialsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.testimonials.map((review) => (
              <div
                key={review.name}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-text text-sm leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="mt-4 font-semibold text-foreground text-sm">
                  {review.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            {t.ctaTitle}
          </h2>
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            {t.ctaDescription}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/966583157819"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-3.5 rounded-lg font-semibold transition-colors shadow-lg"
            >
              {t.whatsappUs}
            </a>
            <a
              href="tel:+966583157819"
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-3.5 rounded-lg font-semibold transition-all"
            >
              {t.callNow}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
