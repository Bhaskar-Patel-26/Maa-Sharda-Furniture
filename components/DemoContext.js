"use client";

import { createContext, useContext, useState } from "react";
import { FULL_BUILD_FEATURES, SHOP_INFO, getWhatsAppLink } from "@/lib/data";
import { IconCheck, IconLock, IconWhatsApp, IconX } from "@/components/Icons";

const DemoContext = createContext(null);

export function DemoProvider({ children }) {
  const [modalInfo, setModalInfo] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openDemoModal = (featureTitle, featureDescription) => {
    setSelectedProduct(null);
    setModalInfo({
      title: featureTitle || "Available in Full Website",
      description:
        featureDescription ||
        "This is a concept preview built to show the look, layout, and customer experience for Maa Sharda Furniture & Electronics.",
    });
  };

  const openQuickView = (product) => {
    setModalInfo(null);
    setSelectedProduct(product);
  };

  const closeAll = () => {
    setModalInfo(null);
    setSelectedProduct(null);
  };

  return (
    <DemoContext.Provider value={{ openDemoModal, openQuickView, closeAll }}>
      {children}

      {/* Full Build / Demo Scope Modal */}
      {modalInfo && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-walnut/60 backdrop-blur-xs p-4"
          onClick={closeAll}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-lg bg-cream border border-sand shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-walnut text-cream px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-brass mb-2">
                  <IconLock className="w-3.5 h-3.5" />
                  <span>Concept Demo Preview</span>
                </div>
                <h3 className="font-display text-2xl font-medium leading-snug">
                  {modalInfo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeAll}
                aria-label="Close modal"
                className="text-cream/70 hover:text-cream transition-colors p-1 cursor-pointer"
              >
                <IconX className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm leading-relaxed text-stone">
                {modalInfo.description}
              </p>

              <div className="bg-linen border border-sand p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-walnut mb-3">
                  Included in the Full Website Build
                </p>
                <ul className="space-y-2.5">
                  {FULL_BUILD_FEATURES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-walnut/90"
                    >
                      <span className="mt-0.5 text-teak shrink-0">
                        <IconCheck className="w-4 h-4" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={getWhatsAppLink(
                    `Hello ${SHOP_INFO.fullName}, I checked the website concept demo and want to discuss "${modalInfo.title}" for the full website.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white text-sm font-medium px-5 py-3 transition-colors"
                >
                  <IconWhatsApp className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
                <button
                  type="button"
                  onClick={closeAll}
                  className="px-5 py-3 border border-walnut/20 text-sm font-medium text-walnut hover:bg-linen transition-colors cursor-pointer"
                >
                  Continue Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-walnut/65 backdrop-blur-xs p-4"
          onClick={closeAll}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-3xl bg-cream border border-sand shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeAll}
              aria-label="Close product preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-cream/90 hover:bg-cream border border-sand flex items-center justify-center text-walnut transition-colors cursor-pointer"
            >
              <IconX className="w-4 h-4" />
            </button>

            <div className="bg-linen aspect-[4/3] md:aspect-auto relative overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-walnut/85 text-cream text-[11px] uppercase tracking-[0.16em] px-2.5 py-1">
                Sample Photo
              </span>
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-teak font-medium mb-2">
                  {selectedProduct.category} • Demo Item
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-walnut leading-tight mb-3">
                  {selectedProduct.name}
                </h3>

                <div className="flex items-baseline gap-2.5 pb-4 mb-4 border-b border-sand">
                  <span className="text-lg font-semibold text-walnut">
                    Est. ₹{selectedProduct.priceEst.toLocaleString("en-IN")}*
                  </span>
                  <span className="text-xs text-stone">
                    *Sample estimate only
                  </span>
                </div>

                <p className="text-sm text-stone leading-relaxed mb-4">
                  {selectedProduct.shortDesc}
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs bg-linen p-3 border border-sand mb-4">
                  <div>
                    <p className="text-stone uppercase tracking-wider text-[10px]">
                      Material / Finish
                    </p>
                    <p className="text-walnut font-medium mt-0.5">
                      {selectedProduct.material}
                    </p>
                  </div>
                  <div>
                    <p className="text-stone uppercase tracking-wider text-[10px]">
                      Approx. Size
                    </p>
                    <p className="text-walnut font-medium mt-0.5">
                      {selectedProduct.dimensions}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2">
                  {selectedProduct.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2 text-xs text-walnut/85"
                    >
                      <span className="text-teak mt-0.5 shrink-0">
                        <IconCheck className="w-3.5 h-3.5" />
                      </span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={getWhatsAppLink(
                    `Hello ${SHOP_INFO.fullName}, I am interested in "${selectedProduct.name}" (${selectedProduct.category}) shown on your website demo. Please share the exact price & availability.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white text-sm font-medium px-5 py-3 transition-colors"
                >
                  <IconWhatsApp className="w-4 h-4" />
                  <span>Get Best Price on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openDemoModal(
                      "Full Product Page & Direct Booking",
                      "In the complete website, every product gets its own SEO-friendly page with multiple photos, exact showroom price, EMI options, color variants, and direct stock status."
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-medium text-stone hover:text-walnut py-2 transition-colors cursor-pointer"
                >
                  <IconLock className="w-3.5 h-3.5" />
                  <span>Multiple angles, colors & EMI in full build</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemo must be used within DemoProvider");
  }
  return ctx;
}
