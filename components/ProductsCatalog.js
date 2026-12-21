"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, SHOP_INFO, getWhatsAppLink } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { useDemo } from "@/components/DemoContext";
import {
  IconFilter,
  IconLock,
  IconSearch,
  IconWhatsApp,
  IconX,
} from "@/components/Icons";

const CATEGORY_TABS = [
  { id: "all", label: "All Items" },
  { id: "beds", label: "Beds" },
  { id: "almirahs", label: "Almirahs" },
  { id: "sofas", label: "Sofas" },
  { id: "dining", label: "Dining" },
  { id: "dressing", label: "Dressing" },
  { id: "electronics", label: "Electronics" },
];

export default function ProductsCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const validInitial = CATEGORY_TABS.some((t) => t.id === initialCategory)
    ? initialCategory
    : "all";

  return <ProductsCatalogInner key={validInitial} initialCategory={validInitial} />;
}

function ProductsCatalogInner({ initialCategory }) {
  const { openDemoModal } = useDemo();
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [segmentFilter, setSegmentFilter] = useState(
    initialCategory === "electronics"
      ? "electronics"
      : initialCategory !== "all"
      ? "furniture"
      : "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (segmentFilter !== "all") {
      list = list.filter((p) => p.segment === segmentFilter);
    }

    if (selectedCategory !== "all") {
      list = list.filter((p) => p.categoryId === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.priceEst - b.priceEst);
        break;
      case "price-desc":
        list.sort((a, b) => b.priceEst - a.priceEst);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return list;
  }, [selectedCategory, segmentFilter, searchQuery, sortBy]);

  const handleReset = () => {
    setSelectedCategory("all");
    setSegmentFilter("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    segmentFilter !== "all" ||
    searchQuery.trim() !== "" ||
    sortBy !== "featured";

  return (
    <div className="space-y-8">
      {/* Control Bar */}
      <div className="bg-linen border border-sand p-4 sm:p-5 space-y-4">
        {/* Top Row: Search + Segment + Sort */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <IconSearch className="w-4 h-4 text-stone absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bed, almirah, sofa, TV, fridge..."
              className="w-full bg-cream border border-sand focus:border-teak outline-none pl-10 pr-9 py-2.5 text-sm text-walnut placeholder:text-stone/70"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone hover:text-walnut p-1 cursor-pointer"
              >
                <IconX className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-3 flex items-center bg-cream border border-sand p-1">
            {[
              { id: "all", label: "All" },
              { id: "furniture", label: "Furniture" },
              { id: "electronics", label: "Electronics" },
            ].map((seg) => (
              <button
                key={seg.id}
                type="button"
                onClick={() => {
                  setSegmentFilter(seg.id);
                  if (seg.id === "electronics") setSelectedCategory("electronics");
                  else if (seg.id === "furniture" && selectedCategory === "electronics") {
                    setSelectedCategory("all");
                  } else if (seg.id === "all") {
                    setSelectedCategory("all");
                  }
                }}
                className={`flex-1 text-xs font-medium py-1.5 px-2 transition-colors cursor-pointer ${
                  segmentFilter === seg.id
                    ? "bg-walnut text-cream"
                    : "text-stone hover:text-walnut"
                }`}
              >
                {seg.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-4 flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-stone shrink-0">
              <IconFilter className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sort:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="w-full bg-cream border border-sand focus:border-teak outline-none px-3 py-2.5 text-sm text-walnut cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Sample Price: Low to High</option>
              <option value="price-desc">Sample Price: High to Low</option>
              <option value="name-asc">Name: A – Z</option>
            </select>
          </div>
        </div>

        {/* Bottom Row: Category Chips + Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-sand/80">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(tab.id);
                    if (tab.id === "electronics") setSegmentFilter("electronics");
                    else if (tab.id !== "all") setSegmentFilter("furniture");
                    else setSegmentFilter("all");
                  }}
                  className={`text-xs font-medium px-3.5 py-2 border transition-colors cursor-pointer ${
                    active
                      ? "bg-teak border-teak text-cream"
                      : "bg-cream border-sand text-walnut/80 hover:border-brass hover:text-walnut"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-stone shrink-0">
            <span>
              Showing <strong className="text-walnut">{filteredProducts.length}</strong>{" "}
              of {PRODUCTS.length} demo items
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="text-teak hover:underline font-medium cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* Preview Limit Placeholder Card (Signals Full Build Value!) */}
          <div className="border-2 border-dashed border-brass/70 bg-linen/70 p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[340px]">
            <div className="w-12 h-12 rounded-full bg-cream border border-brass/60 flex items-center justify-center text-teak">
              <IconLock className="w-5 h-5" />
            </div>
            <div className="space-y-2 max-w-xs">
              <p className="text-[11px] uppercase tracking-[0.2em] text-teak font-semibold">
                Demo Limit Reached
              </p>
              <h3 className="font-display text-2xl font-medium text-walnut">
                100+ More Items in Full Store
              </h3>
              <p className="text-xs sm:text-sm text-stone leading-relaxed">
                This preview displays 9 sample items. Your complete website
                supports unlimited categories, brand filters, festive offers,
                and mobile product upload.
              </p>
            </div>
            <div className="flex flex-col w-full max-w-[230px] gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  openDemoModal(
                    "Unlimited Catalog & Admin Dashboard",
                    "Upload all your beds, wooden & steel almirahs, sofas, dining tables, TVs, fridges, coolers, and washing machines with real prices and instant stock toggles."
                  )
                }
                className="w-full bg-walnut hover:bg-walnut-soft text-cream text-xs font-medium py-3 px-4 transition-colors cursor-pointer"
              >
                See Full Build Features
              </button>
              <a
                href={getWhatsAppLink(
                  `Hello ${SHOP_INFO.fullName}, I didn't see the exact item in the website demo. Please share more designs & prices.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-whatsapp hover:bg-whatsapp-dark text-white text-xs font-medium py-3 px-4 transition-colors"
              >
                <IconWhatsApp className="w-3.5 h-3.5" />
                <span>Ask for More on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-linen border border-sand py-16 px-6 text-center space-y-4">
          <p className="font-display text-2xl text-walnut">
            No sample items match your search
          </p>
          <p className="text-sm text-stone max-w-md mx-auto">
            Remember, this concept demo only includes 9 sample products. Try
            clearing filters or message us directly on WhatsApp for any item.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="bg-walnut text-cream text-sm font-medium px-5 py-2.5 cursor-pointer"
            >
              Reset All Filters
            </button>
            <a
              href={getWhatsAppLink(
                `Hello ${SHOP_INFO.fullName}, I am looking for "${searchQuery || "a product"}". Please share availability & price.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp text-white text-sm font-medium px-5 py-2.5"
            >
              <IconWhatsApp className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* Disclaimer Footnote */}
      <p className="text-xs text-stone border-t border-sand pt-5 leading-relaxed">
        <strong>Note:</strong> All photos, dimensions, and “Est. ₹” figures on
        this page are sample placeholders created purely to demonstrate layout,
        filtering, sorting, and WhatsApp enquiry workflow for{" "}
        {SHOP_INFO.fullName}. Click <strong>Get Price</strong> on any card to
        test the live WhatsApp link ({SHOP_INFO.displayPhone}).
      </p>
    </div>
  );
}
