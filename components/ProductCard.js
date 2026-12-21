"use client";

import { getProductWhatsAppLink } from "@/lib/data";
import { useDemo } from "@/components/DemoContext";
import { IconWhatsApp } from "@/components/Icons";

export default function ProductCard({ product }) {
  const { openQuickView } = useDemo();

  return (
    <article className="group bg-cream border border-sand flex flex-col overflow-hidden transition-all duration-300 hover:border-brass hover:shadow-lg hover:shadow-walnut/5">
      {/* Image */}
      <button
        type="button"
        onClick={() => openQuickView(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-linen text-left cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute top-3 left-3 bg-walnut/85 text-cream text-[10px] uppercase tracking-[0.16em] font-medium px-2.5 py-1">
            {product.tag}
          </span>
        )}
        <span className="absolute bottom-3 right-3 bg-cream/90 backdrop-blur-xs text-walnut text-[10px] uppercase tracking-[0.14em] font-medium px-2 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity border border-sand">
          Quick Preview
        </span>
      </button>

      {/* Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-stone mb-1.5">
            <span>{product.category}</span>
            <span className="text-teak font-medium">Sample</span>
          </div>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="text-left cursor-pointer"
          >
            <h3 className="font-display text-lg font-medium text-walnut leading-snug group-hover:text-teak transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="text-xs text-stone mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDesc}
          </p>
        </div>

        <div className="pt-3 border-t border-sand/80 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="text-base font-semibold text-walnut">
                Est. ₹{product.priceEst.toLocaleString("en-IN")}*
              </span>
              <span className="text-[10px] text-stone ml-1.5">Indicative</span>
            </div>
            <span className="text-[11px] text-stone truncate max-w-[130px]">
              {product.dimensions}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => openQuickView(product)}
              className="border border-walnut/20 hover:border-walnut hover:bg-linen text-walnut text-xs font-medium py-2.5 px-3 transition-colors cursor-pointer"
            >
              Details
            </button>
            <a
              href={getProductWhatsAppLink(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-whatsapp hover:bg-whatsapp-dark text-white text-xs font-medium py-2.5 px-3 transition-colors"
            >
              <IconWhatsApp className="w-3.5 h-3.5 shrink-0" />
              <span>Get Price</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
