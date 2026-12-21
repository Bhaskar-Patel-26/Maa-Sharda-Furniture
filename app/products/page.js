import { Suspense } from "react";
import Link from "next/link";
import ProductsCatalog from "@/components/ProductsCatalog";
import { DemoScopeButton } from "@/components/HomeDemoActions";

export const metadata = {
  title: "Sample Product Catalog — Maa Sharda Furniture & Electronics Demo",
  description:
    "Browse, filter, and sort sample beds, wooden & steel almirahs, sofas, dining tables, and home electronics.",
};

export default function ProductsPage() {
  return (
    <div className="bg-cream py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-sand">
          <div className="space-y-2">
            <nav className="text-xs text-stone flex items-center gap-2">
              <Link href="/" className="hover:text-walnut transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-walnut font-medium">Sample Catalog</span>
            </nav>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-walnut leading-tight">
              Furniture &amp; Electronics Preview
            </h1>
            <p className="text-sm sm:text-base text-stone max-w-2xl">
              Try searching, filtering by category, and sorting items below.
              Every product connects directly to WhatsApp for live price
              enquiries.
            </p>
          </div>

          <DemoScopeButton
            label="Full Catalog Features"
            title="Full Product Management & Filters"
            description="In the finished website, customers can filter by brand, wood type, price range, size, EMI availability, and color — all editable from an easy admin panel."
            className="inline-flex items-center gap-2 bg-linen hover:bg-sand/70 border border-brass/70 text-walnut text-xs sm:text-sm font-medium px-4 py-2.5 self-start md:self-auto transition-colors cursor-pointer"
          />
        </div>

        <Suspense
          fallback={
            <div className="py-16 text-center text-sm text-stone">
              Loading sample catalog...
            </div>
          }
        >
          <ProductsCatalog />
        </Suspense>
      </div>
    </div>
  );
}
