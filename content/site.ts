/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SAI CHITHRA IMPEX INDIA — ALL WEBSITE CONTENT LIVES IN THIS ONE FILE
 * ─────────────────────────────────────────────────────────────────────────────
 *  Anything in [SQUARE BRACKETS] is a placeholder: replace it with real data.
 *  Search this file for "[" to find every placeholder.
 *
 *  Images: `img("photo-id")` builds an Unsplash URL. To use your own photos, put
 *  them in /public/images and write the path instead, e.g. "/images/factory.jpg".
 */

/** Unsplash placeholder photo, e.g. img("1598532163257-ae3c6b2524b6") */
export const img = (id: string) => `https://images.unsplash.com/photo-${id}`;

// ─── Feature flags ───────────────────────────────────────────────────────────
export const flags = {
  /** Shows small "placeholder" notes under stats and the map. Set to false once real data is in. */
  showPlaceholderNotes: true,
};

// ─── Company ─────────────────────────────────────────────────────────────────
export const company = {
  name: "Sai Chithra Impex India",
  legalName: "SAI CHITHRA IMPEX INDIA",
  shortName: "Sai Chithra",
  monogram: "SC",
  foundedYear: "[YEAR]",
  founder: "[FOUNDER NAME]",
  tagline: "Crafted in Leather",
  description:
    "Sai Chithra Impex India is a manufacturer and exporter of fine leather goods — bags, wallets, belts, jackets, footwear and accessories — made by hand for discerning brands worldwide.",
  address: {
    line1: "[STREET ADDRESS]",
    line2: "[AREA / INDUSTRIAL ESTATE]",
    city: "[CITY]",
    state: "[STATE]",
    postcode: "[PIN CODE]",
    country: "India",
  },
  /** Text Google Maps should search for in the embedded map (an address or a place name). */
  mapQuery: "India",
  phone: "[+91 00000 00000]",
  /** Phone number for tel: links — digits only with country code, e.g. "+919876543210" */
  phoneHref: "+910000000000",
  email: "[hello@yourdomain.com]",
  /** WhatsApp number: country code + number, digits only, no "+" — e.g. "919876543210" */
  whatsapp: "910000000000",
  whatsappMessage: "Hello Sai Chithra Impex, I would like to enquire about your leather products.",
  hours: "Monday – Saturday, 9:30 – 18:30 IST",
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};

export const seo = {
  /** Your live domain — also set NEXT_PUBLIC_SITE_URL in .env.local / Vercel. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3005",
  title: "Sai Chithra Impex India — Crafted in Leather",
  description:
    "Manufacturer and exporter of fine leather bags, wallets, belts, jackets, footwear and accessories. Private label and OEM production for brands worldwide.",
  keywords: [
    "leather manufacturer India",
    "leather goods exporter",
    "private label leather bags",
    "OEM leather products",
    "leather wallets manufacturer",
    "leather jackets exporter",
  ],
};

// ─── Navigation ──────────────────────────────────────────────────────────────
export const nav = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Process", href: "/process" },
  { label: "Clients & Countries", href: "/clients" },
  { label: "Contact", href: "/contact" },
];

// ─── Home: hero ──────────────────────────────────────────────────────────────
export const hero = {
  lines: ["Crafted in", "Leather", "Since [YEAR]"],
  /** Which line (0-based) is set in italic */
  italicLine: 1,
  intro:
    "Manufacturers and exporters of fine leather goods, made by hand for the world's most discerning brands.",
  image: img("1787005241178-c9006ea9610b"),
  imageAlt: "An artisan tracing a pattern onto a hide of brown leather",
  primaryCta: { label: "Request a Quote", href: "/contact" },
  secondaryCta: { label: "Explore Collections", href: "/products" },
};

// ─── Home: story teaser ─────────────────────────────────────────────────────
export const story = {
  title: ["A house built", "on the patience", "of the hand."],
  body: [
    "Since [YEAR], Sai Chithra Impex India has turned carefully chosen hides into goods that are made to be used for decades. What began as a small workshop under [FOUNDER NAME] is today a full manufacturing house — yet every piece still passes through the hands of an artisan.",
    "We work quietly, for brands who care about the same things we do: honest materials, precise construction and finishing that rewards a closer look.",
  ],
  values: [
    { title: "Material", text: "Full-grain and top-grain hides, selected one by one." },
    { title: "Method", text: "Traditional techniques, held to modern tolerances." },
    { title: "Measure", text: "Every piece inspected before it leaves our floor." },
  ],
  founderQuote: "“Leather remembers every decision you make. So we make each one carefully.”",
  founderName: "[FOUNDER NAME]",
  founderRole: "Founder",
  images: [
    { src: img("1644258676710-ffb99d7d7a1b"), alt: "Leather panels and hand tools on a dark workbench" },
    { src: img("1647502191516-68a4f8c74ed4"), alt: "Leatherworking tools laid out on a cutting board" },
  ],
  link: { label: "Read our story", href: "/about" },
};

// ─── Home: stats ─────────────────────────────────────────────────────────────
// PLACEHOLDER figures — replace `value` with your real numbers.
export const stats = [
  { value: 25, suffix: "+", label: "Years of craft" },
  { value: 300, suffix: "+", label: "Skilled artisans" },
  { value: 50000, suffix: "", label: "Pieces each month" },
  { value: 30, suffix: "+", label: "Countries served" },
];

// ─── Product categories ─────────────────────────────────────────────────────
export const categories = [
  "Bags",
  "Wallets",
  "Belts",
  "Jackets",
  "Footwear",
  "Accessories",
  "Custom / OEM",
] as const;
export type Category = (typeof categories)[number];

// ─── Home: featured collections ─────────────────────────────────────────────
export const collections: {
  title: Category;
  caption: string;
  image: string;
  alt: string;
  /** Optional second photo, crossfaded in on hover (decorative). */
  hoverImage?: string;
}[] = [
  { title: "Bags", caption: "Totes, satchels, messengers and travel", image: img("1598532163257-ae3c6b2524b6"), alt: "A woven cognac leather tote with a gold chain strap", hoverImage: img("1760624294582-5341f33f9fa4") },
  { title: "Wallets", caption: "Bifolds, card cases and travel wallets", image: img("1628483211662-9bcc692c46dc"), alt: "A tan leather wallet beside stitching tools on a workbench" },
  { title: "Belts", caption: "Dress, casual and fashion belts", image: img("1711443982852-b3df5c563448"), alt: "Two brown leather belts" },
  { title: "Jackets", caption: "Riders, field jackets and outerwear", image: img("1623854156816-4c4fc355ffc7"), alt: "A brown leather jacket hanging on a wooden hook" },
  { title: "Footwear", caption: "Oxfords, loafers and boots", image: img("1777987601431-8d27d2039cc4"), alt: "Brown leather wingtip oxford shoes" },
  { title: "Accessories", caption: "Key pouches, desk and travel pieces", image: img("1689844496310-b261f7602bc2"), alt: "A tan leather zip wallet and key fob on a walnut table" },
];

// ─── Manufacturing process (home section and the /process page) ────────────
// `text` is the short line used on the home page; `detail` is the longer paragraph on the Process page.
export const craftProcess = [
  {
    step: "01",
    title: "Material Selection",
    text: "Every hide is inspected by hand for grain, thickness and character. Only the best sections are marked for cutting.",
    detail:
      "We source full-grain and top-grain hides, tanned and dyed to your specification (vegetable or chrome). Each hide is checked for grain, thickness, colour and natural marks, and linings, threads and hardware are matched to the approved sample.",
    image: img("1778882996716-72c204e3e14b"),
    alt: "Close-up of natural brown leather grain",
  },
  {
    step: "02",
    title: "Designing",
    text: "Your tech pack or sketch becomes a pattern and a sample, refined with you until every detail is approved.",
    detail:
      "Our development team turns your brief into paper patterns and a first sample. We adjust proportions, construction and hardware with you, and production starts only once the sample is signed off.",
    image: img("1647502210988-19681f03a7a0"),
    alt: "Leatherworking tools laid out on a table",
  },
  {
    step: "03",
    title: "Cutting",
    text: "Patterns are traced and cut along the natural lie of the hide, so each panel wears and ages in harmony.",
    detail:
      "Cutters place every pattern piece by hand to follow the grain and avoid natural marks, then cut by knife or press. Panels for one bag are cut from the same hide, so colour and texture stay consistent.",
    image: img("1787070534639-8fc823677aff"),
    alt: "An artisan tracing a pattern onto leather",
  },
  {
    step: "04",
    title: "Stitching",
    text: "Seams are stitched with waxed thread at consistent tension — by machine where it is precise, by hand where it matters.",
    detail:
      "Panels are skived, assembled and stitched with waxed thread at a set stitch length. Edges are then bevelled, burnished and painted in layers, and hardware is fitted and secured.",
    image: img("1628483211662-9bcc692c46dc"),
    alt: "A leather wallet with thread and scissors on a workbench",
  },
  {
    step: "05",
    title: "Quality Checking",
    text: "Each piece is inspected against the approved sample before it is packed — measurements, stitching, colour and hardware.",
    detail:
      "Inspectors check every piece against the approved sample: measurements, stitch count and tension, colour, edge finish and hardware function. Pieces that fall short are reworked or set aside, never shipped.",
    image: img("1632107727999-8c23443472cb"),
    alt: "Finished leather wallets laid out for inspection",
  },
  {
    step: "06",
    title: "Packaging",
    text: "Finished pieces are conditioned, wrapped and packed to your labelling and shipping requirements.",
    detail:
      "Each piece is cleaned, conditioned, stuffed to hold its shape and wrapped in a dust bag. Cartons are packed and labelled to your requirements, with barcodes and swing tags under your label if needed, ready for export.",
    image: img("1689844496310-b261f7602bc2"),
    alt: "A finished tan leather zip wallet and key fob on a walnut table",
  },
];

export const processPage = {
  hero: {
    title: ["From hide", "to finished bag."],
    text: "Six stages, all under one roof in [CITY], each supervised by people who have done it for years.",
    image: img("1644258676710-ffb99d7d7a1b"),
    alt: "A workbench covered with leather finishing tools",
  },
};

// ─── Clients ─────────────────────────────────────────────────────────────────
// Replace `name` with the client's name and add `logo: "/images/clients/xyz.svg"` once you have logo files.
export const clients: { name: string; logo?: string }[] = [
  { name: "Saisons" },
  { name: "Williams" },
];

// ─── Global presence ─────────────────────────────────────────────────────────
// SAMPLE export markets — replace with the countries you actually ship to (name + coordinates).
// Headquarters pin — set lat/lng to your city (default is the centre of India).
export const headquarters = { name: "India", city: "[CITY]", lat: 21.0, lng: 78.5 };

export const countries = [
  { name: "United Kingdom", region: "Europe", lat: 51.5, lng: -0.12 },
  { name: "Germany", region: "Europe", lat: 52.52, lng: 13.4 },
  { name: "France", region: "Europe", lat: 48.86, lng: 2.35 },
  { name: "Italy", region: "Europe", lat: 41.9, lng: 12.5 },
  { name: "Spain", region: "Europe", lat: 40.42, lng: -3.7 },
  { name: "Netherlands", region: "Europe", lat: 52.37, lng: 4.9 },
  { name: "United States", region: "Americas", lat: 40.71, lng: -74.0 },
  { name: "Canada", region: "Americas", lat: 43.65, lng: -79.38 },
  { name: "United Arab Emirates", region: "Middle East", lat: 25.2, lng: 55.27 },
  { name: "Japan", region: "Asia Pacific", lat: 35.68, lng: 139.69 },
  { name: "Australia", region: "Asia Pacific", lat: -33.87, lng: 151.21 },
];

// ─── Home: call to action ────────────────────────────────────────────────────
export const cta = {
  title: ["Let us make", "something lasting."],
  text: "From a single sample to full private-label production, tell us what you have in mind and we will reply within one business day.",
  primary: { label: "Request a Quote", href: "/contact" },
  secondary: { label: "Explore Collections", href: "/products" },
  image: img("1778883008431-4b0e5c78d389"),
  alt: "Textured brown leather with natural creases",
};

// ─── About page ──────────────────────────────────────────────────────────────
export const about = {
  hero: {
    title: ["Heritage,", "held by hand."],
    text: "For more than [NUMBER] years, Sai Chithra Impex India has made leather goods with the same conviction: that good things are made slowly, by people who care.",
    image: img("1607969889240-47791571f4d2"),
    alt: "An artisan working at a bench under a lamp",
  },
  intro: {
    title: "From a single workbench to the world.",
    body: [
      "[FOUNDER NAME] founded the company in [YEAR] with a handful of artisans and an uncompromising standard. That standard has not changed — only the scale has.",
      "Today our facility in [CITY] brings together hide selection, cutting, stitching, finishing and inspection under one roof, giving our partners complete control over quality, cost and timelines.",
    ],
  },
  vision:
    "To be the manufacturing partner the world's leather brands trust first — known for craft, consistency and honest dealing.",
  mission:
    "To make leather goods that last, to deliver every order exactly as approved and on time, and to grow alongside our artisans and our partners.",
  values: [
    { title: "Craft", text: "Traditional techniques, held to modern tolerances." },
    { title: "Consistency", text: "Every piece matches the approved sample, season after season." },
    { title: "Integrity", text: "Clear pricing, honest timelines and documented processes." },
    { title: "Care", text: "For our materials, our artisans and the brands we make for." },
  ],
  timeline: [
    { year: "[YEAR]", title: "The first workshop", text: "[FOUNDER NAME] opens a small workshop in [CITY] with [NUMBER] artisans." },
    { year: "[YEAR]", title: "First export order", text: "Our first shipment leaves India for [COUNTRY]." },
    { year: "[YEAR]", title: "A new facility", text: "We move into a purpose-built [NUMBER] sq. ft. manufacturing facility." },
    { year: "[YEAR]", title: "Certified quality", text: "We achieve [CERTIFICATION] for our quality management system." },
    { year: "[YEAR]", title: "Private label & OEM", text: "We launch a dedicated development studio for brand partners." },
    { year: "Today", title: "[NUMBER]+ countries", text: "Our goods are sold by brands and retailers across [NUMBER] countries." },
  ],
  gallery: [
    { src: img("1628483211662-9bcc692c46dc"), alt: "A leather wallet with waxed thread and scissors on a workbench", caption: "Hand stitching" },
    { src: img("1778882996716-72c204e3e14b"), alt: "Close-up of the grain of a tan leather hide", caption: "Hide inspection" },
    { src: img("1647502210988-19681f03a7a0"), alt: "Leatherworking tools laid out on a table", caption: "Tools of the trade" },
    { src: img("1760533091973-1262bf57d244"), alt: "Leather jackets hanging on a rail", caption: "Outerwear line" },
    { src: img("1787070534639-8fc823677aff"), alt: "An artisan tracing a pattern onto a leather hide", caption: "Cutting room" },
    { src: img("1632107727999-8c23443472cb"), alt: "Finished leather wallets and card cases on a table", caption: "Finished goods" },
  ],
  certifications: [
    { name: "[CERTIFICATION]", text: "e.g. ISO 9001:2015 — Quality management systems" },
    { name: "[CERTIFICATION]", text: "e.g. Leather Working Group (LWG) audited supply" },
    { name: "[CERTIFICATION]", text: "e.g. Social compliance audit (SMETA / BSCI)" },
    { name: "[CERTIFICATION]", text: "e.g. Council for Leather Exports (CLE) member" },
  ],
};

// ─── Products ────────────────────────────────────────────────────────────────
export type Product = {
  slug: string;
  name: string;
  category: Category;
  description: string;
  images: { src: string; alt: string }[];
  materials: string[];
  finishes: string[];
  moq: string;
  leadTime: string;
};

export const products: Product[] = [
  {
    slug: "heritage-tote",
    name: "Heritage Tote",
    category: "Bags",
    description: "An unlined full-grain tote with hand-painted edges and a reinforced base. Built to soften and darken with use.",
    images: [
      { src: img("1760624294582-5341f33f9fa4"), alt: "Three leather tote bags in different colours" },
    ],
    materials: ["Full-grain cow leather, 1.8–2.0 mm", "Waxed polyester thread", "Solid brass rivets"],
    finishes: ["Natural", "Cognac", "Espresso", "Black"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "cognac-messenger",
    name: "Cognac Messenger",
    category: "Bags",
    description: "A soft-structured messenger with an adjustable strap, magnetic flap closure and a fully lined interior.",
    images: [
      { src: img("1600857062241-98e5dba7f214"), alt: "A brown leather sling bag" },
    ],
    materials: ["Top-grain cow leather", "Cotton twill lining", "Antique brass hardware"],
    finishes: ["Cognac", "Tan", "Dark brown"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "structured-satchel",
    name: "Structured Satchel",
    category: "Bags",
    description: "A classic satchel with twin buckle straps, a structured body and a detachable shoulder strap.",
    images: [
      { src: img("1605733513597-a8f8341084e6"), alt: "A grey leather satchel with gold buckles" },
    ],
    materials: ["Smooth cow leather", "Microfibre lining", "Gold-tone buckles"],
    finishes: ["Stone", "Tan", "Black"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "weekender-duffel",
    name: "Weekender Duffel",
    category: "Bags",
    description: "A generous travel duffel with a two-way zip, padded handles and a removable shoulder strap.",
    images: [{ src: img("1758542988969-39a10168b2ce"), alt: "A black leather duffel bag against a white wall" }],
    materials: ["Full-grain cow leather", "Heavy-duty metal zip", "Canvas lining"],
    finishes: ["Black", "Espresso"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "classic-bifold",
    name: "Classic Bifold",
    category: "Wallets",
    description: "A slim bifold with six card slots and a full-length note compartment, edge-painted by hand.",
    images: [
      { src: img("1628483211662-9bcc692c46dc"), alt: "A tan leather bifold wallet on a workbench" },
    ],
    materials: ["Vegetable-tanned leather", "Waxed thread", "RFID lining (optional)"],
    finishes: ["Natural", "Cognac", "Black"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "card-sleeve",
    name: "Card Sleeve",
    category: "Wallets",
    description: "A minimal four-pocket card case cut from a single panel, with debossing available for your brand.",
    images: [
      { src: img("1614330316567-11d8e572db16"), alt: "A person holding a brown leather card wallet" },
    ],
    materials: ["Vegetable-tanned leather", "Waxed thread"],
    finishes: ["Tan", "Espresso", "Forest", "Black"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "dress-belt",
    name: "Full-Grain Dress Belt",
    category: "Belts",
    description: "A 30 mm dress belt in a single strip of full-grain leather, with burnished edges and a polished buckle.",
    images: [
      { src: img("1624222247344-550fb60583dc"), alt: "A brown leather belt with a silver buckle" },
    ],
    materials: ["Full-grain leather, 3.5 mm", "Nickel-free buckle"],
    finishes: ["Brown", "Black", "Reversible"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "casual-belt",
    name: "Casual Belt",
    category: "Belts",
    description: "A 38 mm casual belt with a matte finish and a solid brass roller buckle.",
    images: [{ src: img("1664286074176-5206ee5dc878"), alt: "A leather belt on a dark surface" }],
    materials: ["Crazy-horse leather", "Solid brass buckle"],
    finishes: ["Tan", "Dark brown"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "rider-jacket",
    name: "Rider Jacket",
    category: "Jackets",
    description: "An asymmetric rider jacket in supple lambskin, with quilted lining and custom-branded zips.",
    images: [
      { src: img("1551028719-00167b16eac5"), alt: "A black leather zip-up jacket" },
    ],
    materials: ["Lambskin, 0.6–0.8 mm", "Quilted viscose lining", "Branded metal zips"],
    finishes: ["Black", "Espresso", "Oxblood"],
    moq: "[MOQ] pieces per style",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "field-jacket",
    name: "Field Jacket",
    category: "Jackets",
    description: "A relaxed four-pocket field jacket in waxed cow leather that develops a rich patina.",
    images: [{ src: img("1623854156816-4c4fc355ffc7"), alt: "A brown leather jacket hanging on a wooden hook" }],
    materials: ["Waxed cow leather", "Cotton lining", "Horn buttons"],
    finishes: ["Tan", "Dark brown"],
    moq: "[MOQ] pieces per style",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "wingtip-oxford",
    name: "Wingtip Oxford",
    category: "Footwear",
    description: "A full-brogue oxford, Goodyear-welted or cemented, on your last or ours.",
    images: [
      { src: img("1777987601431-8d27d2039cc4"), alt: "Brown leather wingtip oxford shoes" },
    ],
    materials: ["Calf leather upper", "Leather lining", "Leather or rubber sole"],
    finishes: ["Tan", "Chestnut", "Black"],
    moq: "[MOQ] pairs per style",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "chelsea-boot",
    name: "Chelsea Boot",
    category: "Footwear",
    description: "A clean Chelsea boot with elastic gussets, pull tab and a stacked leather heel.",
    images: [{ src: img("1638609348722-aa2a3a67db26"), alt: "A pair of brown leather boots" }],
    materials: ["Calf or suede upper", "Leather lining", "Rubber sole"],
    finishes: ["Tan", "Dark brown", "Black"],
    moq: "[MOQ] pairs per style",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "key-pouch",
    name: "Key Pouch",
    category: "Accessories",
    description: "A small zip pouch with an integrated key ring — an easy gift or retail add-on.",
    images: [{ src: img("1689844496310-b261f7602bc2"), alt: "A tan leather zip pouch with a key fob" }],
    materials: ["Vegetable-tanned leather", "Brass zip and ring"],
    finishes: ["Natural", "Cognac", "Black"],
    moq: "[MOQ] pieces per colour",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "gentlemans-set",
    name: "Gentleman's Gift Set",
    category: "Accessories",
    description: "A coordinated set of wallet and belt in matching leather, presented in a branded box.",
    images: [
      { src: img("1711443982852-b3df5c563448"), alt: "Two brown leather belts on white paper" },
    ],
    materials: ["Full-grain leather", "Rigid gift box"],
    finishes: ["Brown", "Black"],
    moq: "[MOQ] sets",
    leadTime: "[NUMBER] weeks after sample approval",
  },
  {
    slug: "private-label",
    name: "Private Label Programme",
    category: "Custom / OEM",
    description:
      "Bring us a sketch, a tech pack or a reference sample. We develop patterns, source materials, produce samples and manufacture under your brand.",
    images: [
      { src: img("1647502210988-19681f03a7a0"), alt: "Leatherworking tools laid out on a table" },
      { src: img("1787070534639-8fc823677aff"), alt: "An artisan tracing a pattern onto leather" },
      { src: img("1644258676710-ffb99d7d7a1b"), alt: "A workbench covered with leather tools" },
    ],
    materials: ["Any leather on request", "Custom hardware and branding", "Custom packaging"],
    finishes: ["To your specification"],
    moq: "[MOQ] — discussed per project",
    leadTime: "Sampling in [NUMBER] weeks",
  },
];

// ─── Clients page ────────────────────────────────────────────────────────────
export const clientsPage = {
  hero: {
    title: ["Trusted by brands", "across the world."],
    text: "We manufacture for fashion houses, retailers and private-label brands in [NUMBER] countries.",
    image: img("1637759292654-a12cb2be085e"),
    alt: "Close-up of a finished cognac leather bag",
  },
  // SAMPLE case highlights — replace with real projects.
  cases: [
    {
      client: "[CLIENT NAME]",
      country: "[COUNTRY]",
      title: "A private-label leather goods line",
      text: "Developed [NUMBER] styles from tech packs to production in [NUMBER] weeks, now re-ordered every season.",
      image: img("1760624294582-5341f33f9fa4"),
      alt: "Leather tote bags in different colours",
    },
    {
      client: "[CLIENT NAME]",
      country: "[COUNTRY]",
      title: "Outerwear for a heritage label",
      text: "Lambskin jackets made to the client's own patterns, with branded hardware and custom lining.",
      image: img("1760533091973-1262bf57d244"),
      alt: "Leather jackets hanging on a rail",
    },
    {
      client: "[CLIENT NAME]",
      country: "[COUNTRY]",
      title: "Small leather goods at scale",
      text: "[NUMBER] wallets and card cases each month for a department-store programme, inspected piece by piece.",
      image: img("1632107727999-8c23443472cb"),
      alt: "Leather wallets laid out on a table",
    },
  ],
};

// ─── Contact page ────────────────────────────────────────────────────────────
export const contactPage = {
  hero: {
    title: ["Begin a", "conversation."],
    text: "Tell us about your project. Our team replies to every enquiry within one business day.",
    image: img("1755924648847-f733ed2818c8"),
    alt: "A leather apron hanging on a workshop door",
  },
  quantityOptions: ["Sampling only", "Under 500 pieces", "500 – 2,000 pieces", "2,000 – 10,000 pieces", "10,000+ pieces"],
  success: {
    title: "Thank you.",
    text: "Your enquiry has reached us. A member of our team will reply within one business day.",
  },
};
