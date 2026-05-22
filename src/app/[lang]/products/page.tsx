
import { getDictionary } from "@/i18n/getDictionary";

const productImages = [
  "https://placehold.co/400x300/e2e8f0/475569?text=Copper+Pipes",
  "https://placehold.co/400x300/e2e8f0/475569?text=PVC+Pipes",
  "https://placehold.co/400x300/e2e8f0/475569?text=Switch+Panel",
  "https://placehold.co/400x300/e2e8f0/475569?text=LED+Lights",
  "https://placehold.co/400x300/e2e8f0/475569?text=Circuit+Breaker",
  "https://placehold.co/400x300/e2e8f0/475569?text=Tool+Kit",
  "https://placehold.co/400x300/e2e8f0/475569?text=Pipe+Wrench",
  "https://placehold.co/400x300/e2e8f0/475569?text=Sealant",
  "https://placehold.co/400x300/e2e8f0/475569?text=Electrical+Tape",
  "https://placehold.co/400x300/e2e8f0/475569?text=Faucets",
  "https://placehold.co/400x300/e2e8f0/475569?text=Thermostat",
  "https://placehold.co/400x300/e2e8f0/475569?text=Drain+Kit",
];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return {
    title: `${dict.products.pageTitle} - Al Mahdiya HomeFix`,
    description: dict.products.pageDescription,
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = dict.products;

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

      {/* Categories */}
      <section className="py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {t.categories.map((cat, i) => (
              <span
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                  i === 0
                    ? "bg-primary text-white"
                    : "bg-background-section text-text hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {t.items.map((product, i) => (
              <div
                key={product.name}
                className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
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
                  <p className="mt-2 text-sm text-text line-clamp-2">
                    {product.description}
                  </p>
                  <a
                    href="https://wa.me/966583157819"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block bg-primary hover:bg-primary-dark text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    {t.inquireWhatsApp}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
