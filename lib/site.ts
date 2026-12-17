// All content below was taken from the old site, https://www.chauhanelectronics.in/
// (scraped December 2026). Edit here and every page updates.

// The new site lives on .com. The old .in domain should be pointed here too: next.config.ts
// redirects it (page by page) to this address so search rankings carry over.
export const siteUrl = "https://www.chauhanelectronics.com";

export const business = {
  name: "Chauhan Electronics",
  // As written on the shop's signboard
  nameHindi: "चौहान इलेक्ट्रॉनिक्स",
  tagline: "Batteries, inverters & solar solutions since 1990",
  established: 1990,
  partners: ["Mr. Pardeep Kumar", "Mr. Kuldeep Singh"],
  natureOfBusiness: "Manufacturers, Exporters, Wholesaler, Retailer",
  marketCovered: "Domestic",
  gst: "06AYJPS5765R1ZA",
  address: {
    line1: "Near Railway Crossing, Loharu Road",
    locality: "Loharu",
    district: "Bhiwani",
    city: "Loharu, Bhiwani",
    state: "Haryana",
    pincode: "127021",
    country: "India",
  },
  phones: [
    { label: "Mobile / WhatsApp", display: "+91 97284 00241", tel: "+919728400241" },
    { label: "Mobile", display: "+91 93154 47828", tel: "+919315447828" },
    { label: "Office", display: "+91 1664 240034", tel: "+911664240034" },
    { label: "Office", display: "+91 1664 244076", tel: "+911664244076" },
  ],
  whatsapp: "919728400241",
  email: "chauhanbwn@gmail.com",
  rating: { score: 4.5, count: 30 },
  brands: ["Exide", "Tata Green", "Microtek"],
  listings: [
    { name: "ExportersIndia", url: "https://www.exportersindia.com/chauhan-electronics/" },
    {
      name: "Indian Yellow Pages",
      url: "https://www.indianyellowpages.com/bhiwani/chauhan-electronics-loharu-bhiwani-1897637/",
    },
  ],
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.city}, ${business.address.state} - ${business.address.pincode}, ${business.address.country}`;

export function whatsappLink(message = "Hello! I found your website and am interested in your products.") {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const about = {
  intro:
    "Chauhan Electronics is a reputed organization engaged in supplying Automobile Batteries and Electronic Items. Our range of Automobile Batteries includes Sealed Lead Acid Battery, Automotive Batteries and Battery Tester, whereas our Electronic items comprise Microtek Inverter, Online UPS, Servo Voltage Stabilizer, Solar Panel and Inverter Battery. We procure these products from reliable vendors of the industry who meet the company's quality standards. The products we offer are widely renowned in the industry for their robust construction, accurate dimension, high efficiency and advanced technology.",
  history:
    "We are a Bhiwani, Haryana based company that came into existence in 1990. Under the leadership of our Partners, Mr. Pardeep Kumar and Mr. Kuldeep Singh, the company has developed a good reputation in the domestic market. We offer premium quality products to our clients at the most competitive prices and always ensure they get the best in terms of quality, efficiency, delivery and price.",
  pillars: [
    {
      title: "Warehousing Facility",
      text: "We have developed a modern warehousing facility in our premises, where we store a diverse variety of goods in bulk quantity. Our warehouse is divided into segments and compartments to facilitate proper storage, and we keep upgrading it at regular intervals to ensure smooth stacking and retrieval of goods.",
    },
    {
      title: "Quality",
      text: "We are a quality-oriented firm that entered this industry with an aim to provide the finest quality products and highly professional services, including on-time delivery. Before supplying, we conduct stringent quality tests on diverse parameters to ensure the high efficiency and reliability of our products.",
    },
    {
      title: "Our Team",
      text: "The success of the company rests on the support of its professional team members and their sincerity and dedication. Our people work with a philosophy of proper coordination that keeps the whole process hassle-free for our customers.",
    },
  ],
};

export type CategoryId = "batteries" | "power" | "solar";

export const categories: { id: CategoryId; name: string; blurb: string }[] = [
  {
    id: "batteries",
    name: "Batteries",
    blurb:
      "Automotive, inverter and sealed lead acid batteries from Exide and Tata Green. We are an authorized distributor of Exide and Tata Green batteries.",
  },
  {
    id: "power",
    name: "Power Backup & Protection",
    blurb: "Microtek inverters, online UPS systems and servo voltage stabilizers for homes, offices and institutions.",
  },
  {
    id: "solar",
    name: "Solar",
    blurb: "Solar panels and rooftop solar water heaters that cut your electricity bills.",
  },
];

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  image: string;
  gallery?: string[];
  short: string;
  description: string;
  highlights: string[];
  specs?: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: "two-wheeler-battery",
    name: "Two Wheeler Battery",
    category: "batteries",
    image: "/images/products/two-wheeler-battery.jpg",
    short: "Exide batteries for bikes and scooters with self-start performance.",
    description:
      "We offer high quality Two Wheeler Batteries that find wide application in the Automobile Industry. Our Two Wheeler Battery is widely reckoned among clients for its robust construction and easy installation. It increases the performance of two wheelers by enabling self-start, and our clients can avail it at the most affordable price from us.",
    highlights: ["Precise construction", "Zero maintenance", "Energy efficient", "Easy to install"],
    specs: [
      { label: "Brand", value: "Exide" },
      { label: "Application", value: "Automobile Industry" },
      { label: "Weight", value: "10–20 kg" },
      { label: "Features", value: "Heat resistance, stable performance, durable" },
      { label: "Warranty", value: "1 year" },
    ],
  },
  {
    slug: "four-wheeler-battery",
    name: "Four Wheeler Battery",
    category: "batteries",
    image: "/images/products/four-wheeler-battery.jpg",
    short: "Authorized distributor of Exide Max and Tata Green car batteries.",
    description:
      "Chauhan Electronics is a proud Four Wheeler Battery supplier in Bhiwani (Haryana). We offer branded Four Wheeler Batteries for a variety of four wheeler vehicles. We are an authorized distributor of Exide Max and Tata Green Batteries, brands trusted for their matchless, trouble-free performance, and we make them available at very competitive prices.",
    highlights: ["Fast charging", "Long life", "Trusted brands", "Competitive prices"],
    specs: [
      { label: "Brands", value: "Exide Max, Tata Green" },
      { label: "Application", value: "Automobile Industry" },
      { label: "Weight", value: "10–20 kg" },
      { label: "Load capacity", value: "5 kW" },
      { label: "Features", value: "Fast chargeable, long life" },
      { label: "Warranty", value: "1 year" },
    ],
  },
  {
    slug: "electric-bike-battery",
    name: "Electric Bike Battery",
    category: "batteries",
    image: "/images/products/electric-bike-battery.jpg",
    short: "VRLA technology batteries built for e-bikes and e-scooters.",
    description:
      "We specialize in supplying Electric Bike Batteries produced using the latest VRLA technology. Our Electric Bike Battery is known for its long functional life and excellent performance. Owing to its reliability, zero maintenance and cost effectiveness, it is in high demand in the automotive industry.",
    highlights: ["Precise construction", "Zero maintenance", "Energy efficient", "Easy to install"],
  },
  {
    slug: "inverter-battery",
    name: "Inverter Battery",
    category: "batteries",
    image: "/images/products/inverter-battery.jpg",
    gallery: ["/images/products/inverter-battery.jpg", "/images/products/inverter-battery-2.jpg"],
    short: "Tubular inverter batteries in a range of capacities.",
    description:
      "We offer an exclusive range of Inverter Batteries sourced from reliable vendors in the market. Our Inverter Batteries are available in different capacities and specifications, and our clients widely praise them for their quick charging and light weight.",
    highlights: [
      "Corrosion resistant terminals",
      "Durable and user-friendly",
      "Maintenance free",
      "High power and voltage",
    ],
  },
  {
    slug: "sealed-lead-acid-battery",
    name: "Sealed Lead Acid Battery",
    category: "batteries",
    image: "/images/products/sealed-lead-acid-battery.jpg",
    short: "Compact, low-maintenance SMF batteries with high standby capacity.",
    description:
      "We are a reliable supplier of Sealed Lead Acid Batteries that are highly durable and appreciated for their high performance. They can be easily installed as per your needs, are compact in size and require very little maintenance.",
    highlights: ["Precise construction", "Compact design", "Light weight", "High standby capacity", "Cost effective"],
  },
  {
    slug: "battery-tester",
    name: "Battery Tester",
    category: "batteries",
    image: "/images/products/battery-tester.jpg",
    short: "Accurate, corrosion-resistant testers for workshops and dealers.",
    description:
      "We are a reliable supplier of Battery Testers used across the Automobile Industry. Our Battery Tester is highly efficient and gives accurate results. Thanks to its corrosion resistant terminals, it is in wide demand among our clients.",
    highlights: [
      "Smooth performance",
      "User-friendly",
      "Corrosion resistant terminals",
      "Maintenance free",
      "High power and voltage",
    ],
  },
  {
    slug: "microtek-inverter",
    name: "Microtek Inverter",
    category: "power",
    image: "/images/products/microtek-inverter.jpg",
    short: "Reliable home and office inverters that handle long power cuts.",
    description:
      "We offer high quality Microtek Inverters to our clients. They are widely used in commercial establishments, offices, educational institutions and households, and are capable of withstanding long power cuts. We offer Microtek Inverters at the most economical prices.",
    highlights: [
      "User-friendly",
      "Smooth performance",
      "Corrosion resistant terminals",
      "High power and voltage",
      "Maintenance free",
    ],
  },
  {
    slug: "online-ups",
    name: "Online UPS",
    category: "power",
    image: "/images/products/online-ups.jpg",
    short: "Clean, uninterrupted power even in low-voltage conditions.",
    description:
      "We are counted among the prominent suppliers of superior quality Online UPS. Assembled using high grade components, our Online UPS systems offer high efficiency and long functional life. Clients appreciate them for providing the required electricity irrespective of low voltage conditions.",
    highlights: [
      "User-friendly",
      "Smooth performance",
      "Corrosion resistant terminals",
      "High power and voltage",
      "Maintenance free",
    ],
  },
  {
    slug: "servo-voltage-stabilizer",
    name: "Servo Voltage Stabilizer",
    category: "power",
    image: "/images/products/servo-voltage-stabilizer.jpg",
    short: "Protects sensitive equipment from voltage fluctuation.",
    description:
      "We supply premium quality Servo Voltage Stabilizers assembled using high grade components. They are widely installed in areas with high fluctuation in voltage supply, where sophisticated equipment could otherwise get damaged.",
    highlights: [
      "Corrosion resistant terminals",
      "User-friendly",
      "High power and voltage",
      "Maintenance free",
      "Smooth performance",
    ],
  },
  {
    slug: "solar-panel",
    name: "Solar Panel",
    category: "solar",
    image: "/images/products/solar-panel.jpg",
    short: "Efficient, compact solar panels built for a long operational life.",
    description:
      "We are counted among the reliable suppliers of Solar Panels that are highly efficient and compact in design. Our associated vendors precisely construct the panels to ensure a long operational life. Due to their power-saving features and accurate dimensions, these Solar Panels are in high demand.",
    highlights: [
      "Corrosion resistant terminals",
      "User-friendly",
      "High power and voltage",
      "Maintenance free",
      "Cost effective",
    ],
  },
  {
    slug: "solar-water-heater",
    name: "Solar Water Heater",
    category: "solar",
    image: "/images/products/solar-water-heater.jpg",
    short: "Rooftop solar water heaters from 100 to 1000 LPD.",
    description:
      "Automatic rooftop solar hot water heaters available in capacities from 100 LPD up to 1000 LPD, suitable for homes, hostels, hotels and institutions. Hot water from sunlight, with no running cost.",
    highlights: ["Automatic operation", "Rooftop installation", "100–1000 LPD capacity", "1 year warranty"],
    specs: [
      { label: "Type", value: "Solar hot water heater" },
      { label: "Driven type", value: "Solar" },
      { label: "Capacity", value: "100 LPD to 1000 LPD" },
      { label: "Installation", value: "Rooftop" },
      { label: "Automatic grade", value: "Automatic" },
      { label: "Weight", value: "10–50 kg" },
      { label: "Warranty", value: "1 year" },
      { label: "Packaging", value: "Carton" },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export const testimonials = [
  {
    name: "Kunvar Gaurav Singh",
    product: "Four Wheeler Battery",
    text: "Unmatched quality! This product is a cut above the rest. The materials, construction, and overall feel are superior. It's clear that it's built to last and provide satisfaction for years to come.",
  },
  {
    name: "Dr. B. C. Ghumare",
    product: "Two Wheeler Battery",
    text: "I'm extremely satisfied with the purchase and highly recommend it to anyone looking for something reliable.",
  },
  {
    name: "Pooja Gore",
    product: "Solar Panel",
    text: "Product quality is excellent, it was a great experience with you guys, keep up the good work.",
  },
  {
    name: "Nandu Kumar",
    product: "Servo Voltage Stabilizer",
    text: "Mind-blowing attention to detail! It's evident how much thought goes into creating their exceptional products.",
  },
  {
    name: "K T Satya",
    product: "Online UPS",
    text: "Premium quality product range, which makes them different from other vendors.",
  },
  {
    name: "Riyaz Molla",
    product: "Servo Voltage Stabilizer",
    text: "Products are made with really good quality, I will recommend you guys.",
  },
  { name: "Isha", product: "Solar Panel", text: "Truly a game-changer that surpasses expectations." },
  { name: "Arif Shaik", product: "Two Wheeler Battery", text: "Thank you for your utmost support & efforts." },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

// Answers use only facts from the old site. Shown on the home page and marked up for search engines.
export const faqs = [
  {
    q: "Where is Chauhan Electronics located?",
    a: `Our shop is near the Railway Crossing on Loharu Road, Loharu, Bhiwani district, Haryana - 127021. We have been serving Loharu, Bhiwani and nearby areas since ${business.established}.`,
  },
  {
    q: "Which battery brands do you sell?",
    a: "We are an authorized distributor of Exide and Tata Green batteries, including Exide Max car batteries. We also supply Microtek inverters, online UPS systems and servo voltage stabilizers.",
  },
  {
    q: "Do you sell two wheeler, four wheeler and e-bike batteries?",
    a: "Yes. We stock Exide two wheeler batteries, Exide Max and Tata Green four wheeler batteries, and VRLA electric bike batteries, along with inverter batteries and sealed lead acid batteries.",
  },
  {
    q: "What warranty do your batteries come with?",
    a: "Our two wheeler and four wheeler batteries come with a 1 year warranty, as do our solar water heaters. Ask us for the warranty on any specific model.",
  },
  {
    q: "Do you supply solar panels and solar water heaters?",
    a: "Yes. We supply efficient solar panels and automatic rooftop solar water heaters in capacities from 100 LPD to 1000 LPD.",
  },
  {
    q: "Do you supply in bulk or wholesale?",
    a: "Yes. We are wholesalers as well as retailers, with a modern warehouse on our premises where we keep goods in bulk quantity, so we can handle large and repeat orders.",
  },
  {
    q: "How can I get the latest price?",
    a: `Call us on ${business.phones[0].display} or ${business.phones[1].display}, message us on WhatsApp, or send an enquiry from the contact page. We will share the best price and availability.`,
  },
];
