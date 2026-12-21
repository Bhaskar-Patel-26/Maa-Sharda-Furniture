"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SHOP_INFO, getWhatsAppLink } from "@/lib/data";
import { useDemo } from "@/components/DemoContext";
import { IconMenu, IconWhatsApp, IconX } from "@/components/Icons";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { openDemoModal } = useDemo();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#categories", label: "Categories" },
    { href: "/products", label: "Products" },
    { href: "/#combos", label: "Combos" },
    { href: "/#visit", label: "Visit Store" },
  ];

  // Close mobile menu on Escape key and lock background scroll while open
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        {/* Slim Concept Demo Top Bar */}
        <div className="bg-walnut text-cream/90 text-[11px] sm:text-xs tracking-wide border-b border-cream/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brass shrink-0" />
              <span className="truncate">
                <strong className="text-brass font-semibold">
                  CONCEPT DEMO
                </strong>
                <span className="hidden sm:inline text-cream/80">
                  {" "}
                  — Sample catalog &amp; layout preview for {SHOP_INFO.fullName}
                </span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openDemoModal(
                  "What's Included in the Full Website?",
                  "This preview highlights the visual direction and user flow. Your final build replaces all sample items with real showroom products, pricing, and easy management tools."
                );
              }}
              className="text-brass hover:text-cream underline underline-offset-4 whitespace-nowrap font-medium transition-colors cursor-pointer shrink-0"
            >
              Full Build Scope →
            </button>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="relative bg-cream border-b border-sand shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
            {/* Brand Wordmark */}
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex flex-col leading-none group min-w-0"
            >
              <div className="flex items-center gap-2">
                <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-walnut truncate">
                  {SHOP_INFO.name}
                </span>
                <span className="text-[9px] uppercase tracking-[0.18em] px-1.5 py-0.5 border border-brass/70 text-teak font-semibold bg-linen shrink-0">
                  Demo
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-stone mt-1 truncate">
                Furniture &amp; Electronics
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-7 lg:gap-9">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/products"
                    ? pathname === "/products"
                    : link.href === "/" && pathname === "/";
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-colors relative py-1 ${
                      isActive
                        ? "text-teak"
                        : "text-walnut/80 hover:text-walnut"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-teak" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right CTA */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={getWhatsAppLink(
                  `Hello ${SHOP_INFO.fullName}, I would like to enquire about furniture & electronics prices.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white text-xs sm:text-sm font-medium px-4 py-2.5 transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                className="md:hidden relative z-10 inline-flex items-center justify-center w-10 h-10 border border-sand bg-cream text-walnut hover:bg-linen active:bg-sand/60 transition-colors cursor-pointer touch-manipulation"
              >
                {menuOpen ? (
                  <IconX className="w-5 h-5" />
                ) : (
                  <IconMenu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Overlay (mounted outside sticky/backdrop header to avoid mobile clipping) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-walnut/50 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />

          {/* Slide-out Panel */}
          <div
            id="mobile-nav-drawer"
            className="fixed top-0 right-0 bottom-0 w-[82%] max-w-xs bg-cream border-l border-sand shadow-2xl flex flex-col"
          >
            <div className="h-16 px-5 border-b border-sand flex items-center justify-between bg-linen">
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold text-walnut">
                  {SHOP_INFO.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-stone mt-1">
                  Menu • Demo Preview
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 inline-flex items-center justify-center border border-sand bg-cream text-walnut hover:bg-sand/50 transition-colors cursor-pointer"
              >
                <IconX className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-sand/70">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/products"
                    ? pathname === "/products"
                    : link.href === "/" && pathname === "/";
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? "text-teak"
                        : "text-walnut hover:text-teak"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-teak" />
                    )}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openDemoModal(
                    "What's Included in the Full Website?",
                    "This preview highlights the visual direction and user flow. Your final build replaces all sample items with real showroom products, pricing, and easy management tools."
                  );
                }}
                className="w-full text-left py-3.5 text-sm font-medium text-teak hover:text-teak-dark transition-colors cursor-pointer"
              >
                Full Build Scope →
              </button>
            </div>

            <div className="p-5 border-t border-sand bg-linen space-y-2.5">
              <a
                href={getWhatsAppLink(
                  `Hello ${SHOP_INFO.fullName}, I would like to enquire about your products.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white text-sm font-medium py-3 px-4 transition-colors"
              >
                <IconWhatsApp className="w-4 h-4" />
                <span>WhatsApp ({SHOP_INFO.displayPhone})</span>
              </a>
              <p className="text-[11px] text-stone text-center">
                Concept demo — sample photos &amp; estimates
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
