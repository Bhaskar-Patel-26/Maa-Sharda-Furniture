import "./globals.css";
import { DemoProvider } from "@/components/DemoContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata = {
  title: "Maa Sharda Furniture & Electronics — Concept Demo",
  description:
    "Interactive website concept preview for Maa Sharda Furniture & Electronics. Explore beds, wooden & steel almirahs, sofas, dining sets, and home appliances.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-walnut selection:bg-teak/20 selection:text-walnut">
        <DemoProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </DemoProvider>
      </body>
    </html>
  );
}
