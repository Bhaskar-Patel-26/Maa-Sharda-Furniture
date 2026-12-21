import Link from "next/link";
import {
  CATEGORIES,
  FULL_BUILD_FEATURES,
  PRODUCTS,
  SAMPLE_REVIEWS,
  SHOP_INFO,
  getWhatsAppLink,
} from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { DemoArrowButton, DemoScopeButton } from "@/components/HomeDemoActions";
import {
  IconArrowRight,
  IconCheck,
  IconClock,
  IconExternalLink,
  IconMapPin,
  IconPhone,
  IconShield,
  IconSparkles,
  IconStar,
  IconTag,
  IconTruck,
  IconWhatsApp,
} from "@/components/Icons";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  const trustPillars = [
    {
      icon: IconSparkles,
      title: "Quality Craftsmanship",
      desc: "Solid wood beds, heavy-gauge steel almirahs, and branded home electronics picked for lasting durability.",
    },
    {
      icon: IconTag,
      title: "Honest Showroom Pricing",
      desc: "Direct WhatsApp price quotes with clear specs and festival combo offers on every purchase.",
    },
    {
      icon: IconTruck,
      title: "Safe Home Delivery",
      desc: "Careful handling, timely local delivery, and setup support for furniture and heavy appliances.",
    },
    {
      icon: IconShield,
      title: "Trusted Local Support",
      desc: "Warranty guidance and after-sales assistance from a showroom your family can always visit.",
    },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[540px] sm:min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden bg-walnut">
        <img
          src="/images/hero-showroom.jpg"
          alt="Warm contemporary living room showcase for Maa Sharda Furniture & Electronics"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Left editorial dark scrim for effortless text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(24,19,15,0.88) 0%, rgba(24,19,15,0.68) 46%, rgba(24,19,15,0.22) 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-brass/50 bg-walnut/50 backdrop-blur-xs px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-brass mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brass" />
              <span>Showroom Website Concept Demo</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-medium text-cream leading-[1.08] tracking-tight">
              Timeless Furniture &amp; Modern Electronics for Your Home
            </h1>

            <p className="mt-5 text-base sm:text-lg text-cream/80 max-w-xl leading-relaxed">
              Explore beds, wooden &amp; steel almirahs, sofa sets, dining tables,
              and smart home appliances at{" "}
              <strong className="text-cream font-medium">
                {SHOP_INFO.fullName}
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 bg-teak hover:bg-teak-dark text-cream text-sm font-medium px-6 py-3.5 transition-colors"
              >
                <span>Explore Sample Catalog</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={getWhatsAppLink(
                  `Hello ${SHOP_INFO.fullName}, I would like to know about your latest furniture & electronics collection and pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-cream/10 hover:bg-whatsapp border border-cream/35 hover:border-whatsapp text-cream text-sm font-medium px-6 py-3.5 backdrop-blur-xs transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
                <span>WhatsApp for Price</span>
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-cream/20 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-cream/75">
              <div>
                <span className="text-brass font-semibold">Furniture</span>{" "}
                • Beds, Almirahs, Sofas &amp; Dining
              </div>
              <div>
                <span className="text-brass font-semibold">Electronics</span>{" "}
                • TVs, Fridges &amp; Washers
              </div>
              <div>
                <span className="text-brass font-semibold">Direct</span>{" "}
                • WhatsApp Price Enquiry
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY */}
      <section id="categories" className="py-16 sm:py-22 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-teak font-semibold mb-2">
                Browse Categories
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-walnut leading-tight">
                Curated for Every Room
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-walnut hover:text-teak border-b border-walnut/30 hover:border-teak pb-1 self-start sm:self-auto transition-colors"
            >
              <span>View All Sample Items</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group bg-linen border border-sand overflow-hidden transition-all duration-300 hover:border-brass hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] overflow-hidden bg-sand/40">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 text-center">
                  <h3 className="font-display text-base font-medium text-walnut group-hover:text-teak transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-[11px] text-stone mt-0.5 leading-snug">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PREVIEW COLLECTION */}
      <section className="py-16 sm:py-22 bg-linen border-y border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-teak font-semibold mb-2">
                Featured Preview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-walnut leading-tight">
                Popular Showroom Picks
              </h2>
              <p className="text-sm text-stone mt-2 max-w-xl">
                Showing 4 sample highlights with indicative demo pricing. Tap any
                item for a quick preview or instant WhatsApp price inquiry.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-walnut hover:bg-walnut-soft text-cream text-sm font-medium px-5 py-3 transition-colors self-start md:self-auto"
            >
              <span>Filter &amp; Sort All Items</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WEDDING & HOME COMBO SPOTLIGHT */}
      <section id="combos" className="py-16 sm:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-linen border border-sand overflow-hidden">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-full relative overflow-hidden">
              <img
                src="/images/product-bed.jpg"
                alt="Complete bedroom and wedding combo showcase"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-walnut text-brass text-[11px] uppercase tracking-[0.2em] px-3 py-1.5 font-medium">
                Sample Combo Highlight
              </span>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-teak font-semibold mb-2">
                  All Under One Roof
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-walnut leading-tight">
                  Complete Home &amp; Shaadi Combo Packages
                </h2>
              </div>

              <p className="text-sm sm:text-base text-stone leading-relaxed">
                Bundle double beds, wooden or steel almirahs, dressing tables,
                sofas, and essential electronics like LED TVs, refrigerators, and
                washing machines in one customized package.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-walnut/90">
                {[
                  "Double Bed + Almirah Sets",
                  "Custom Sofa & Center Table",
                  "Fridge, TV & Washing Machine",
                  "Single-Window Delivery",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teak/12 text-teak flex items-center justify-center shrink-0">
                      <IconCheck className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={getWhatsAppLink(
                    `Hello ${SHOP_INFO.fullName}, I want to enquire about complete Home / Wedding (Shaadi) combo packages and pricing.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white text-sm font-medium px-6 py-3.5 transition-colors"
                >
                  <IconWhatsApp className="w-4 h-4" />
                  <span>Ask Combo Price on WhatsApp</span>
                </a>
                <DemoScopeButton
                  label="Combo Builder in Full Build"
                  title="Interactive Combo Package Builder"
                  description="In the full website, shoppers can pick a bed, almirah, sofa, and appliance bundle to send a complete itemized quote directly to your WhatsApp."
                  className="inline-flex items-center gap-2 border border-walnut/25 hover:border-walnut text-walnut text-sm font-medium px-5 py-3.5 transition-colors cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-16 sm:py-22 bg-linen border-t border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-teak font-semibold mb-2">
              Why Maa Sharda
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-walnut">
              Built on Quality &amp; Everyday Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-cream border border-sand p-6 sm:p-7 space-y-4"
                >
                  <div className="w-11 h-11 bg-linen border border-sand flex items-center justify-center text-teak">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-medium text-walnut">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-stone leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. SAMPLE TESTIMONIALS */}
      <section className="py-16 sm:py-22 bg-cream border-t border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-teak font-semibold mb-2">
                Customer Stories • Layout Preview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-walnut">
                What Local Families Say
              </h2>
            </div>
            <span className="text-xs text-stone bg-linen border border-sand px-3 py-1.5 self-start sm:self-auto">
              *Sample placeholder reviews — real Google Reviews linked in full build
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {SAMPLE_REVIEWS.map((review) => (
              <div
                key={review.name}
                className="bg-linen/70 border border-sand p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-brass">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <IconStar key={n} className="w-4 h-4" />
                    ))}
                  </div>
                  <p className="text-sm text-walnut/90 leading-relaxed italic">
                    “{review.text}”
                  </p>
                </div>
                <div className="pt-4 border-t border-sand">
                  <p className="font-medium text-sm text-walnut">
                    {review.name}
                  </p>
                  <p className="text-xs text-stone">{review.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. VISIT SHOWROOM & CONTACT */}
      <section id="visit" className="py-16 sm:py-22 bg-linen border-t border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Details */}
            <div className="lg:col-span-5 bg-cream border border-sand p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-teak font-semibold mb-2">
                    Visit Showroom
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium text-walnut leading-tight">
                    {SHOP_INFO.name} Furniture &amp; Electronics
                  </h2>
                </div>

                <div className="space-y-4 pt-2 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 bg-linen border border-sand flex items-center justify-center text-teak shrink-0">
                      <IconMapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-medium text-walnut">Showroom Location</p>
                      <a
                        href={SHOP_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teak hover:underline inline-flex items-center gap-1 mt-0.5"
                      >
                        <span>View on Google Maps</span>
                        <IconExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <p className="text-xs text-stone mt-0.5">
                        Full street address &amp; landmark added in final launch.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 bg-linen border border-sand flex items-center justify-center text-teak shrink-0">
                      <IconPhone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-medium text-walnut">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={getWhatsAppLink(
                          `Hello ${SHOP_INFO.fullName}, please share showroom details & directions.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-walnut/85 hover:text-whatsapp mt-0.5 block font-medium"
                      >
                        {SHOP_INFO.displayPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 bg-linen border border-sand flex items-center justify-center text-teak shrink-0">
                      <IconClock className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-medium text-walnut">Store Timings</p>
                      <p className="text-stone mt-0.5">
                        {SHOP_INFO.sampleHours}
                      </p>
                      <p className="text-[11px] text-stone/80">
                        *Indicative timings — updated with exact hours in full build.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={SHOP_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-walnut hover:bg-walnut-soft text-cream text-sm font-medium px-4 py-3 transition-colors"
                >
                  <IconMapPin className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={getWhatsAppLink(
                    `Hello ${SHOP_INFO.fullName}, I want to plan a showroom visit and check item prices.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white text-sm font-medium px-4 py-3 transition-colors"
                >
                  <IconWhatsApp className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Clean Architectural Location Card */}
            <div className="lg:col-span-7 bg-walnut text-cream relative overflow-hidden min-h-[320px] flex flex-col justify-between p-8 sm:p-10 border border-walnut">
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(#c2a26d 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-brass border border-brass/40 px-3 py-1">
                  <IconMapPin className="w-3.5 h-3.5" />
                  <span>Google Maps Pin Connected</span>
                </span>
                <span className="text-[11px] text-cream/60 hidden sm:inline">
                  Live map embed in full website
                </span>
              </div>

              <div className="relative z-10 my-8 max-w-md space-y-3">
                <h3 className="font-display text-2xl sm:text-3xl font-medium">
                  Experience Quality in Person
                </h3>
                <p className="text-sm text-cream/75 leading-relaxed">
                  Tap below to open the exact Google Maps location link for{" "}
                  {SHOP_INFO.fullName} and navigate straight to our showroom.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3">
                <a
                  href={SHOP_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brass hover:bg-cream text-walnut text-sm font-semibold px-5 py-3 transition-colors"
                >
                  <span>Open Google Location</span>
                  <IconExternalLink className="w-4 h-4" />
                </a>
                <DemoArrowButton
                  label="Interactive Map + Photos"
                  title="Embedded Google Map & Showroom Gallery"
                  description="The full website embeds an interactive live map, showroom interior photography, real store timings, and local SEO schema so customers find you directly on Google."
                  className="inline-flex items-center gap-2 border border-cream/30 hover:border-brass text-cream text-sm font-medium px-5 py-3 transition-colors cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONCEPT DEMO vs FULL WEBSITE BANNER (Protects ₹15K Pitch!) */}
      <section className="py-16 sm:py-20 bg-cream border-t border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-brass/60 bg-linen p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.24em] text-teak font-semibold">
                  Preview Notice
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-walnut leading-tight">
                  This is a Visual Concept Demo — Ready to Scale into Your Full Store
                </h2>
                <p className="text-sm text-stone leading-relaxed">
                  Only 9 sample items and placeholder layouts are shown here to
                  demonstrate design direction, mobile polish, filtering, and
                  direct WhatsApp enquiry flow.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {FULL_BUILD_FEATURES.slice(0, 6).map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2.5 bg-cream border border-sand p-3.5"
                  >
                    <span className="text-teak mt-0.5 shrink-0">
                      <IconCheck className="w-4 h-4" />
                    </span>
                    <span className="text-walnut/90 text-xs sm:text-sm leading-snug">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
