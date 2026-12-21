export const SHOP_INFO = {
  name: "Maa Sharda",
  fullName: "Maa Sharda Furniture & Electronics",
  tagline: "Crafted Furniture & Trusted Home Appliances",
  whatsappNumber: "918871871670",
  displayPhone: "+91 88718 71670",
  mapsUrl: "https://share.google/uLCeFfGnnLV1WIR2J",
  sampleHours: "10:00 AM – 9:00 PM (Mon – Sun)*",
};

export function getWhatsAppLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${text}`;
}

export function getProductWhatsAppLink(product) {
  return getWhatsAppLink(
    `Hello ${SHOP_INFO.fullName}, I saw "${product.name}" (${product.category}) on the website demo. Please share the latest price, availability, and color/size options.`
  );
}

export const CATEGORIES = [
  {
    id: "beds",
    label: "Beds",
    segment: "furniture",
    image: "/images/product-bed.jpg",
    description: "King, Queen & Hydraulic Storage",
  },
  {
    id: "almirahs",
    label: "Almirahs",
    segment: "furniture",
    image: "/images/product-almirah.jpg",
    description: "Wooden & Heavy Steel Wardrobes",
  },
  {
    id: "sofas",
    label: "Sofa Sets",
    segment: "furniture",
    image: "/images/product-sofa.jpg",
    description: "L-Shape, 3+2 & Recliner Sets",
  },
  {
    id: "dining",
    label: "Dining Tables",
    segment: "furniture",
    image: "/images/product-dining.jpg",
    description: "4 & 6-Seater Solid Wood Sets",
  },
  {
    id: "dressing",
    label: "Dressing Tables",
    segment: "furniture",
    image: "/images/product-dressing.jpg",
    description: "Modern Mirror & Storage Units",
  },
  {
    id: "electronics",
    label: "Electronics",
    segment: "electronics",
    image: "/images/product-tv.jpg",
    description: "Smart TVs, Fridges & Washers",
  },
];

export const PRODUCTS = [
  {
    id: "royal-walnut-hydraulic-bed",
    name: "Royal Walnut Hydraulic King Bed",
    category: "Beds",
    categoryId: "beds",
    segment: "furniture",
    priceEst: 28500,
    tag: "Bestseller",
    material: "Solid Teak / Walnut Finish",
    dimensions: "78 × 72 in (King)",
    image: "/images/product-bed.jpg",
    featured: true,
    shortDesc:
      "Box storage double bed with smooth hydraulic lift and cushioned headboard for everyday comfort.",
    specs: [
      "King size with full under-bed storage",
      "Upholstered soft-touch beige headboard",
      "Finish customizable in full catalog",
    ],
  },
  {
    id: "mirror-3door-wood-almirah",
    name: "Classic 3-Door Wooden Almirah",
    category: "Almirahs",
    categoryId: "almirahs",
    segment: "furniture",
    priceEst: 22900,
    tag: "Popular",
    material: "Engineered Wood & Walnut Veneer",
    dimensions: "78 × 54 × 20 in",
    image: "/images/product-almirah.jpg",
    featured: true,
    shortDesc:
      "Spacious three-door wardrobe featuring a full-length dressing mirror, hanging rail, and secure locker.",
    specs: [
      "Full-length central mirror panel",
      "Dedicated locker & multi-tier shelving",
      "Matte black heavy-duty handles",
    ],
  },
  {
    id: "sage-heavy-steel-almirah",
    name: "Dual-Tone Heavy Steel Almirah",
    category: "Almirahs",
    categoryId: "almirahs",
    segment: "furniture",
    priceEst: 15800,
    tag: "Durable",
    material: "Powder-Coated CRCA Steel",
    dimensions: "78 × 36 × 19 in",
    image: "/images/product-steel-almirah.jpg",
    featured: true,
    shortDesc:
      "Rust-resistant modern steel wardrobe in an elegant matte dual-tone finish with built-in safe locker.",
    specs: [
      "Heavy-gauge powder-coated steel body",
      "Integrated locker with dual keys",
      "Available in custom shades & mirror options",
    ],
  },
  {
    id: "sand-l-shape-sofa",
    name: "Comfort L-Shape Sectional Sofa",
    category: "Sofas",
    categoryId: "sofas",
    segment: "furniture",
    priceEst: 34500,
    tag: "New Arrival",
    material: "Textured Fabric & Teak Frame",
    dimensions: "5-Seater (L-Shape)",
    image: "/images/product-sofa.jpg",
    featured: false,
    shortDesc:
      "Deep-cushioned sectional sofa crafted with high-density foam and warm sand-beige upholstery.",
    specs: [
      "Solid wood internal frame support",
      "Stain-resistant woven upholstery",
      "Left/right lounger orientation options",
    ],
  },
  {
    id: "sheesham-6-seater-dining",
    name: "6-Seater Solid Wood Dining Set",
    category: "Dining Tables",
    categoryId: "dining",
    segment: "furniture",
    priceEst: 31000,
    tag: "Family Pick",
    material: "Solid Sheesham Finish",
    dimensions: "58 × 36 in + 6 Chairs",
    image: "/images/product-dining.jpg",
    featured: false,
    shortDesc:
      "Warm family dining table paired with six cushioned high-back chairs built for daily gatherings.",
    specs: [
      "Scratch-resistant natural wood polish",
      "Oatmeal cushioned ergonomic seating",
      "4-seater variant available in full range",
    ],
  },
  {
    id: "round-mirror-dressing-table",
    name: "Modern Walnut Dressing Table",
    category: "Dressing Tables",
    categoryId: "dressing",
    segment: "furniture",
    priceEst: 12400,
    tag: "Trending",
    material: "Walnut Finish & Brass Knobs",
    dimensions: "68 × 30 × 16 in",
    image: "/images/product-dressing.jpg",
    featured: false,
    shortDesc:
      "Minimalist dressing unit with a round LED mirror, deep drawers, and a tucked cushioned stool.",
    specs: [
      "Round mirror with warm ambient glow",
      "Smooth-glide vanity drawers",
      "Matching cushioned stool included",
    ],
  },
  {
    id: "55-inch-4k-smart-tv",
    name: '55" Frameless 4K Smart LED TV',
    category: "Electronics",
    categoryId: "electronics",
    segment: "electronics",
    priceEst: 36990,
    tag: "Featured",
    material: "Ultra-Slim Bezel Display",
    dimensions: "55 Inch Screen",
    image: "/images/product-tv.jpg",
    featured: true,
    shortDesc:
      "Crisp 4K UHD smart television with rich sound and built-in streaming apps for home entertainment.",
    specs: [
      "4K Ultra HD crystal-clear panel",
      "Dual-band Wi-Fi & multiple HDMI ports",
      "Brand & warranty details on WhatsApp",
    ],
  },
  {
    id: "double-door-inverter-fridge",
    name: "Double-Door Frost-Free Refrigerator",
    category: "Electronics",
    categoryId: "electronics",
    segment: "electronics",
    priceEst: 26490,
    tag: "Energy Saver",
    material: "Brushed Champagne Finish",
    dimensions: "260 – 340 L Class",
    image: "/images/product-fridge.jpg",
    featured: false,
    shortDesc:
      "Spacious frost-free inverter refrigerator keeping fruits and essentials fresh with low power use.",
    specs: [
      "Convertible cooling & toughened shelves",
      "Smart inverter compressor efficiency",
      "Multiple capacities in showroom stock",
    ],
  },
  {
    id: "front-load-washing-machine",
    name: "Automatic Front-Load Washing Machine",
    category: "Electronics",
    categoryId: "electronics",
    segment: "electronics",
    priceEst: 27990,
    tag: "Smart Home",
    material: "Graphite Metallic Drum",
    dimensions: "7 kg – 8 kg Class",
    image: "/images/product-washing-machine.jpg",
    featured: false,
    shortDesc:
      "Gentle fabric care with quick-wash cycles, silent motor performance, and modern digital controls.",
    specs: [
      "Inverter motor for quiet operation",
      "Hot wash & hygiene steam modes",
      "Installation & warranty via store",
    ],
  },
];

export const FULL_BUILD_FEATURES = [
  "Complete catalog upload (100+ beds, almirahs, sofas & electronics)",
  "Real showroom prices, GST tags, festive offers & discount badges",
  "Easy mobile-friendly Admin Panel to add/edit/hide items anytime",
  "Direct WhatsApp order list & custom Shaadi Combo builder",
  "Live embedded Google Map, timings & synced Google Reviews",
  "EMI / Finance info section & custom brand pages (LG, Samsung, etc.)",
  "Local Google SEO setup & fast mobile performance optimization",
];

export const SAMPLE_REVIEWS = [
  {
    name: "Rajesh K.*",
    note: "Bought a king bed & steel almirah",
    text: "Great finish on the wooden bed and timely delivery right to our home. Very polite staff and fair pricing.",
  },
  {
    name: "Priya S.*",
    note: "Wedding furniture combo",
    text: "Got our complete bedroom set and refrigerator together from one showroom. Made shopping so convenient.",
  },
  {
    name: "Amit V.*",
    note: "Smart TV & sofa set",
    text: "Clean showroom with good display options across furniture and electronics. Quick WhatsApp response too.",
  },
];
