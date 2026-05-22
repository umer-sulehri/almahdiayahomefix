import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

import { getDictionary } from "@/i18n/getDictionary";

const infoIcons = [MapPin, Phone, Mail, Clock];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: `${dict.contact.pageTitle} - Al Mahdiya HomeFix`,
    description: dict.contact.pageDescription,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = dict.contact;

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

      {/* Contact Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {t.formTitle}
              </h2>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      {t.fullName}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder={t.fullNamePlaceholder}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      {t.phoneNumber}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder={t.phonePlaceholder}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    {t.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder={t.emailPlaceholder}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    {t.serviceNeeded}
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm text-text"
                  >
                    <option value="">{t.selectService}</option>
                    {t.serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    {t.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
                >
                  {t.sendMessage}
                </button>
              </form>

              {/* WhatsApp CTA */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg flex items-center gap-3">
                <MessageCircle className="w-6 h-6 text-green-600 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-green-800">
                    {t.preferWhatsApp}
                  </p>
                  <a
                    href="https://wa.me/966583157819"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-green-700 hover:underline"
                  >
                    {t.chatWhatsApp}
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Info & Map */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {t.infoTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                {t.info.map((info, i) => {
                  const Icon = infoIcons[i];
                  return (
                    <div
                      key={info.title}
                      className="bg-background-section rounded-xl p-5"
                    >
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground text-sm">
                        {info.title}
                      </h3>
                      {info.details.map((detail) => (
                        <p key={detail} className="text-text text-sm mt-1">
                          {detail}
                        </p>
                      ))}
                    </div>
                  );
                })}
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.674536257489!2d46.6752957!3d24.7135517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sAl%20Olaya%2C%20Riyadh%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Al Mahdiya HomeFix Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
