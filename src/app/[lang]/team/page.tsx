import { CheckCircle, Clock } from "lucide-react";

import { getDictionary } from "@/i18n/getDictionary";

const memberImages = [
  "https://placehold.co/300x300/e2e8f0/475569?text=Khalid",
  "https://placehold.co/300x300/e2e8f0/475569?text=Omar",
  "https://placehold.co/300x300/e2e8f0/475569?text=Yusuf",
  "https://placehold.co/300x300/e2e8f0/475569?text=Saeed",
  "https://placehold.co/300x300/e2e8f0/475569?text=Ali",
  "https://placehold.co/300x300/e2e8f0/475569?text=Faisal",
];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: `${dict.team.pageTitle} - Al Mahdiya HomeFix`,
    description: dict.team.pageDescription,
  };
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = dict.team;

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

      {/* Team Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.members.map((member, i) => (
              <div
                key={member.name}
                className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative">
                  <img
                    src={memberImages[i]}
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <span
                    className={`absolute top-4 ${lang === "ar" ? "left-4" : "right-4"} flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                      member.available
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {member.available ? (
                      <CheckCircle className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    {member.available ? t.available : t.busy}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium text-sm">
                    {member.role}
                  </p>
                  <p className="text-text-muted text-sm mt-1">
                    {member.exp} {t.experience}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-background-section text-text text-xs px-3 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
