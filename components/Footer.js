"use client";

import Link from "next/link";
import { SHOP_INFO, getWhatsAppLink } from "@/lib/data";
import { useDemo } from "@/components/DemoContext";
import { IconExternalLink, IconMapPin, IconPhone, IconWhatsApp } from "@/components/Icons";

export default function Footer() {
  const { openDemoModal } = useDemo();

  return (
    <footer className="bg-walnut text-cream/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-medium text-cream">
                {SHOP_INFO.name}
              </p>
              <p className="text-[11px] uppercase tracking-[0.24em] text-brass mt-1">
                Furniture & Electronics
              </p>
            </div>
            <p className="text-sm text-cream/70 max-w-md leading-relaxed">
              Your one-stop showroom for solid wood beds, wooden &amp; steel
              almirahs, sofa sets, dining tables, and trusted home electronics.
            </p>
            <div className="inline-flex items-center gap-2 border border-brass/40 bg-walnut-soft px-3 py-1.5 text-[11px] text-brass">
              <span>Interactive Concept Demo • Sample photos &amp; indicative rates</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-brass font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>
                <Link href="/" className="hover:text-cream transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-cream transition-colors"
                >
                  Sample Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=beds"
                  className="hover:text-cream transition-colors"
                >
                  Double Beds
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=almirahs"
                  className="hover:text-cream transition-colors"
                >
                  Almirahs &amp; Wardrobes
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=electronics"
                  className="hover:text-cream transition-colors"
                >
                  Home Electronics
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    openDemoModal(
                      "Admin Panel & Complete Website",
                      "See how easily you can update product photos, prices, festive banners, and stock status from your phone once the full website is delivered."
                    )
                  }
                  className="hover:text-brass transition-colors cursor-pointer"
                >
                  Full Build Features
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-brass font-semibold mb-4">
              Showroom Contact
            </h4>
            <ul className="space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-2.5">
                <IconPhone className="w-4 h-4 text-brass mt-0.5 shrink-0" />
                <a
                  href={getWhatsAppLink(
                    `Hello ${SHOP_INFO.fullName}, I would like more details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream transition-colors"
                >
                  {SHOP_INFO.displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <IconMapPin className="w-4 h-4 text-brass mt-0.5 shrink-0" />
                <a
                  href={SHOP_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream transition-colors inline-flex items-center gap-1"
                >
                  <span>Open Google Maps Location</span>
                  <IconExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
            <a
              href={getWhatsAppLink(
                `Hello ${SHOP_INFO.fullName}, please share showroom location & price details.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white text-xs font-medium px-4 py-2.5 transition-colors"
            >
              <IconWhatsApp className="w-4 h-4" />
              <span>Get Price on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/55">
          <p>
            © {new Date().getFullYear()} {SHOP_INFO.fullName}. All rights
            reserved.
          </p>
          <p>Concept demo website — final content &amp; catalog updated on launch.</p>
        </div>
      </div>
    </footer>
  );
}
