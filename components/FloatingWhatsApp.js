"use client";

import { SHOP_INFO, getWhatsAppLink } from "@/lib/data";
import { IconWhatsApp } from "@/components/Icons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppLink(
        `Hello ${SHOP_INFO.fullName}, I visited the website demo and would like to enquire about prices and availability.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 group inline-flex items-center gap-2.5 bg-whatsapp hover:bg-whatsapp-dark text-white pl-3.5 pr-4 py-3 rounded-full shadow-lg shadow-walnut/25 transition-all hover:scale-[1.03]"
    >
      <IconWhatsApp className="w-5 h-5" />
      <span className="text-xs sm:text-sm font-medium hidden sm:inline">
        Get Price on WhatsApp
      </span>
    </a>
  );
}
