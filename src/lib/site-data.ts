export const GALLERY_CATEGORIES = [
  "Home Cleaning",
  "Office Cleaning",
  "Kitchen Cleaning",
  "Bathroom Cleaning",
  "Living Room Cleaning",
  "Professional Team",
  "Cleaning Equipment",
  "Before & After",
] as const;

export const ENQUIRY_STATUSES = ["New", "Contacted", "In Progress", "Completed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const FALLBACK_IMAGE = "/images/fallback.svg";
export const FOOTER_CREDIT = "Designed and development by SOSynch Ai Tech";

export type Settings = {
  businessName: string;
  shortName: string;
  description: string;
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  serviceArea: string;
  instagram: string;
  facebook: string;
  heroHeading: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroImage: string;
};

export type About = {
  intro: string;
  mission: string;
  vision: string;
  philosophy: string;
  team: string;
  quality: string;
  whyChoose: string[];
  image: string;
  teamImage: string;
};

export type Service = {
  id: string;
  slug: string;
  title: string;
  category: string;
  short: string;
  description: string;
  features: string[];
  benefits: string[];
  image: string;
};

export type CleaningPackage = {
  id: string;
  name: string;
  image: string;
  details: string;
  includes: string[];
  price: string;
  enabled: boolean;
};

export type GalleryItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  enabled: boolean;
};

export type Enquiry = {
  id: string;
  name: string;
  mobile: string;
  service: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
};

export type SiteState = {
  settings: Settings;
  about: About;
  serviceCategories: string[];
  services: Service[];
  packages: CleaningPackage[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  enquiries: Enquiry[];
};

export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "service"
  );
}

function digits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function telHref(phone: string): string {
  return `tel:${digits(phone)}`;
}

export function waHref(phone: string, text?: string): string {
  const d = digits(phone);
  const full = d.length === 10 ? `91${d}` : d;
  return `https://wa.me/${full}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

const img = (name: string) => `/images/${name}.webp`;

const services: Service[] = [
  {
    id: "s1",
    slug: "home-cleaning",
    title: "Home Cleaning",
    category: "Residential",
    short: "Complete room-by-room cleaning that keeps your home fresh, tidy and welcoming.",
    description:
      "Our home cleaning service covers every room of your house with a planned, room-by-room routine. The team dusts, sweeps, mops and sanitises living areas, bedrooms, kitchen and bathrooms so your family comes back to a fresh and healthy home.",
    features: [
      "Dusting of furniture, shelves and fixtures",
      "Sweeping and wet mopping of all floors",
      "Kitchen platform and sink cleaning",
      "Bathroom and toilet sanitisation",
      "Cobweb removal and switchboard wiping",
    ],
    benefits: [
      "A consistently clean and healthy home",
      "More free time for your family",
      "Trained staff with proper equipment",
    ],
    image: img("home-cleaning"),
  },
  {
    id: "s2",
    slug: "office-cleaning",
    title: "Office Cleaning",
    category: "Commercial",
    short: "Neat, hygienic workspaces that leave a good impression on staff and visitors.",
    description:
      "A clean office improves focus and reflects well on your business. We clean workstations, cabins, conference rooms, pantry and washrooms on a schedule that suits your working hours, with minimal disturbance to your team.",
    features: [
      "Workstation, cabin and reception cleaning",
      "Floor sweeping, mopping and carpet vacuuming",
      "Pantry and washroom sanitisation",
      "Glass partition and door cleaning",
      "Dustbin clearing and waste disposal",
    ],
    benefits: [
      "Professional look for clients and visitors",
      "Healthier workplace for employees",
      "Flexible timing before or after office hours",
    ],
    image: img("office-cleaning"),
  },
  {
    id: "s3",
    slug: "deep-cleaning",
    title: "Deep Home Cleaning",
    category: "Deep Cleaning",
    short: "Intensive top-to-bottom cleaning that reaches corners regular cleaning misses.",
    description:
      "Deep home cleaning is a detailed, top-to-bottom service for homes that need more than a routine clean. We scrub floors and tiles, clean inside-reach corners, treat stains, and refresh sofas, kitchen and bathrooms using professional machines and safe cleaning solutions.",
    features: [
      "Machine scrubbing of floors and tiles",
      "Kitchen degreasing including chimney exterior",
      "Bathroom descaling and stain removal",
      "Sofa, mattress and upholstery vacuuming",
      "Window, grill and balcony cleaning",
    ],
    benefits: [
      "Removes built-up dirt, grease and stains",
      "Ideal before festivals, functions or moving in",
      "Noticeably fresher and brighter rooms",
    ],
    image: img("deep-cleaning"),
  },
  {
    id: "s4",
    slug: "one-day-cleaning",
    title: "One-Day Cleaning",
    category: "One-Day",
    short: "A full team finishes your complete home cleaning in a single visit.",
    description:
      "Short on time? Our one-day cleaning service sends a full team with all equipment to complete your home cleaning in a single day. It is a convenient choice before guests arrive, during festivals or whenever your home needs a quick and thorough refresh.",
    features: [
      "Dedicated team for same-day completion",
      "All rooms, kitchen and bathrooms covered",
      "Equipment and cleaning materials included",
      "Available for 1BHK, 2BHK and 3BHK homes",
      "Convenient slot booking by phone or WhatsApp",
    ],
    benefits: [
      "Whole home cleaned in one visit",
      "No need to arrange materials yourself",
      "Perfect for busy families and working couples",
    ],
    image: img("one-day-cleaning"),
  },
  {
    id: "s5",
    slug: "1bhk-cleaning",
    title: "1BHK Cleaning",
    category: "Residential",
    short: "Affordable, complete cleaning designed for compact 1BHK homes.",
    description:
      "Our 1BHK cleaning package is planned for compact homes. The team covers the hall, bedroom, kitchen and bathroom in one visit so that every corner of your flat is clean, fresh and ready to live in.",
    features: [
      "Hall and bedroom dusting and mopping",
      "Kitchen platform, sink and tiles cleaning",
      "Bathroom and toilet cleaning",
      "Fans, switchboards and doors wiped",
    ],
    benefits: ["Budget-friendly package", "Quick completion", "Suitable for tenants and owners"],
    image: img("1bhk-cleaning"),
  },
  {
    id: "s6",
    slug: "2bhk-cleaning",
    title: "2BHK Cleaning",
    category: "Residential",
    short: "Thorough cleaning for 2BHK flats covering both bedrooms, hall and kitchen.",
    description:
      "The 2BHK cleaning service is our most requested home package. Two bedrooms, hall, kitchen and bathrooms are cleaned in a structured way so that nothing is missed and the whole family enjoys a fresh home.",
    features: [
      "Two bedrooms and hall cleaning",
      "Kitchen and dining area cleaning",
      "Bathrooms scrubbed and sanitised",
      "Balcony and window cleaning",
    ],
    benefits: ["Right-sized team for the home", "Clear scope of work", "Great value for families"],
    image: img("2bhk-cleaning"),
  },
  {
    id: "s7",
    slug: "3bhk-cleaning",
    title: "3BHK Cleaning",
    category: "Residential",
    short: "Larger team and complete coverage for spacious 3BHK homes.",
    description:
      "Spacious homes need more hands and more planning. For 3BHK homes we send a larger team that works room by room, covering all bedrooms, living and dining areas, kitchen, bathrooms and balconies.",
    features: [
      "Three bedrooms, living and dining cleaning",
      "Detailed kitchen cleaning",
      "All bathrooms scrubbed and sanitised",
      "Balconies, windows and grills cleaned",
    ],
    benefits: [
      "Larger team for faster work",
      "Uniform quality in every room",
      "Supervised service",
    ],
    image: img("3bhk-cleaning"),
  },
  {
    id: "s8",
    slug: "commercial-housekeeping",
    title: "Commercial Housekeeping",
    category: "Commercial",
    short: "Dependable housekeeping staff for shops, showrooms, clinics and buildings.",
    description:
      "We provide housekeeping support for commercial spaces such as shops, showrooms, clinics, societies and business premises. Our staff follow a daily checklist to keep lobbies, corridors, washrooms and common areas clean and presentable.",
    features: [
      "Lobby, corridor and staircase cleaning",
      "Machine floor scrubbing where required",
      "Washroom upkeep through the day",
      "Common area and parking cleaning",
      "Supervisor checks and reporting",
    ],
    benefits: [
      "Clean premises for customers and visitors",
      "Uniformed, disciplined staff",
      "Plans to suit your premises",
    ],
    image: img("commercial-housekeeping"),
  },
  {
    id: "s9",
    slug: "regular-housekeeping",
    title: "Regular Housekeeping",
    category: "Housekeeping",
    short: "Scheduled housekeeping visits that keep your space clean all year round.",
    description:
      "Regular housekeeping is for customers who want their home or office maintained on a fixed schedule. Choose daily, weekly or monthly visits and our staff will take care of routine cleaning so your space always looks its best.",
    features: [
      "Daily, weekly or monthly schedules",
      "Routine dusting, sweeping and mopping",
      "Bed making and room arrangement",
      "Kitchen and bathroom upkeep",
    ],
    benefits: [
      "Always guest-ready home",
      "Familiar, reliable staff",
      "No last-minute cleaning stress",
    ],
    image: img("regular-housekeeping"),
  },
  {
    id: "s10",
    slug: "maintenance-cleaning",
    title: "Professional Maintenance Cleaning",
    category: "Housekeeping",
    short: "Periodic maintenance cleaning of glass, floors and fixtures by trained staff.",
    description:
      "Maintenance cleaning protects the look and life of your property. Our trained staff take care of glass and window cleaning, floor care, fixture polishing and other periodic work that keeps homes and commercial premises in top condition.",
    features: [
      "Glass, window and facade-reach cleaning",
      "Floor care and polishing support",
      "Fixture, fitting and railing cleaning",
      "Periodic checklists for premises",
    ],
    benefits: [
      "Property stays in good condition",
      "Prevents heavy dirt build-up",
      "Trained staff with the right tools",
    ],
    image: img("maintenance-cleaning"),
  },
];

const packages: CleaningPackage[] = [
  {
    id: "p1",
    name: "1BHK Cleaning",
    image: img("1bhk-cleaning"),
    details: "Complete cleaning of hall, one bedroom, kitchen and bathroom for compact homes.",
    includes: [
      "Hall and bedroom cleaning",
      "Kitchen cleaning",
      "1 bathroom cleaning",
      "Floor mopping",
    ],
    price: "₹1,499 onwards",
    enabled: true,
  },
  {
    id: "p2",
    name: "2BHK Cleaning",
    image: img("2bhk-cleaning"),
    details: "Structured cleaning of two bedrooms, hall, kitchen and bathrooms for family homes.",
    includes: [
      "Hall and 2 bedrooms cleaning",
      "Kitchen cleaning",
      "2 bathrooms cleaning",
      "Balcony and window cleaning",
    ],
    price: "₹2,299 onwards",
    enabled: true,
  },
  {
    id: "p3",
    name: "3BHK Cleaning",
    image: img("3bhk-cleaning"),
    details: "Larger team for three bedrooms, living and dining, kitchen, bathrooms and balconies.",
    includes: [
      "Living, dining and 3 bedrooms",
      "Detailed kitchen cleaning",
      "All bathrooms cleaning",
      "Balconies, windows and grills",
    ],
    price: "₹3,199 onwards",
    enabled: true,
  },
  {
    id: "p4",
    name: "Full Home Deep Cleaning",
    image: img("deep-cleaning"),
    details: "Intensive top-to-bottom deep cleaning with machines for a completely refreshed home.",
    includes: [
      "Machine floor and tile scrubbing",
      "Kitchen degreasing",
      "Bathroom descaling",
      "Sofa and mattress vacuuming",
      "Windows, grills and balcony",
    ],
    price: "₹3,999 onwards",
    enabled: true,
  },
  {
    id: "p5",
    name: "Office Cleaning",
    image: img("office-cleaning"),
    details: "Workstations, cabins, pantry and washrooms cleaned around your office timings.",
    includes: [
      "Workstations and cabins",
      "Floor and carpet cleaning",
      "Pantry and washrooms",
      "Glass partitions",
    ],
    price: "₹2,499 onwards",
    enabled: true,
  },
  {
    id: "p6",
    name: "One-Day Cleaning",
    image: img("one-day-cleaning"),
    details: "A full team with equipment completes your home cleaning in a single visit.",
    includes: [
      "Same-day completion",
      "All rooms, kitchen and bathrooms",
      "Equipment and materials included",
      "1BHK, 2BHK and 3BHK options",
    ],
    price: "₹1,799 onwards",
    enabled: true,
  },
];

const gallery: GalleryItem[] = [
  {
    id: "g1",
    title: "Bedroom dusting",
    description: "Careful dusting of shelves and furniture.",
    category: "Home Cleaning",
    image: img("home-cleaning"),
  },
  {
    id: "g2",
    title: "Fresh bedroom finish",
    description: "Bed making and room arrangement after cleaning.",
    category: "Home Cleaning",
    image: img("regular-housekeeping"),
  },
  {
    id: "g3",
    title: "Spotless 2BHK home",
    description: "Living and dining area after a full clean.",
    category: "Home Cleaning",
    image: img("2bhk-cleaning"),
  },
  {
    id: "g4",
    title: "Workstation cleaning",
    description: "Desks and monitors wiped and sanitised.",
    category: "Office Cleaning",
    image: img("office-cleaning"),
  },
  {
    id: "g5",
    title: "Conference room carpet",
    description: "Carpet vacuuming in a meeting room.",
    category: "Office Cleaning",
    image: img("office-carpet-cleaning"),
  },
  {
    id: "g6",
    title: "Lobby floor scrubbing",
    description: "Machine scrubbing of a commercial lobby.",
    category: "Office Cleaning",
    image: img("commercial-housekeeping"),
  },
  {
    id: "g7",
    title: "Kitchen platform cleaning",
    description: "Granite counter and hob wiped clean.",
    category: "Kitchen Cleaning",
    image: img("kitchen-cleaning"),
  },
  {
    id: "g8",
    title: "Bathroom sanitisation",
    description: "Basin, tiles and fittings scrubbed.",
    category: "Bathroom Cleaning",
    image: img("bathroom-cleaning"),
  },
  {
    id: "g9",
    title: "Living room vacuuming",
    description: "Rug and floor vacuumed for a fresh living room.",
    category: "Living Room Cleaning",
    image: img("living-room-cleaning"),
  },
  {
    id: "g10",
    title: "Sofa deep cleaning",
    description: "Upholstery cleaned with a professional machine.",
    category: "Living Room Cleaning",
    image: img("deep-cleaning"),
  },
  {
    id: "g11",
    title: "Premium 3BHK living room",
    description: "Marble floor shining after cleaning.",
    category: "Living Room Cleaning",
    image: img("3bhk-cleaning"),
  },
  {
    id: "g12",
    title: "Our housekeeping team",
    description: "Uniformed and equipped cleaning staff.",
    category: "Professional Team",
    image: img("about-team"),
  },
  {
    id: "g13",
    title: "Supervised service",
    description: "A supervisor checks the work on site.",
    category: "Professional Team",
    image: img("team-supervisor"),
  },
  {
    id: "g14",
    title: "One-day cleaning team",
    description: "A full team working together in one visit.",
    category: "Professional Team",
    image: img("one-day-cleaning"),
  },
  {
    id: "g15",
    title: "Professional equipment",
    description: "Vacuum, mops and safe cleaning solutions.",
    category: "Cleaning Equipment",
    image: img("cleaning-equipment"),
  },
  {
    id: "g16",
    title: "Glass cleaning tools",
    description: "Squeegee and extension pole for tall windows.",
    category: "Cleaning Equipment",
    image: img("maintenance-cleaning"),
  },
  {
    id: "g17",
    title: "Kitchen hob: before & after",
    description: "Illustrative before-and-after concept.",
    category: "Before & After",
    image: img("before-after-kitchen"),
  },
  {
    id: "g18",
    title: "Bathroom tiles: before & after",
    description: "Illustrative before-and-after concept.",
    category: "Before & After",
    image: img("before-after-bathroom"),
  },
];

const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sneha Kulkarni",
    role: "2BHK home owner",
    rating: 5,
    text: "The team arrived on time and cleaned every room properly. The kitchen and bathrooms looked completely fresh after the service.",
    enabled: true,
  },
  {
    id: "t2",
    name: "Rahul Deshmukh",
    role: "Office manager",
    rating: 5,
    text: "Our office is cleaned before working hours without disturbing anyone. Staff are polite, uniformed and consistent.",
    enabled: true,
  },
  {
    id: "t3",
    name: "Priya Joshi",
    role: "3BHK home owner",
    rating: 4,
    text: "We booked one-day cleaning before a family function. The whole house was finished in a single visit and looked wonderful.",
    enabled: true,
  },
  {
    id: "t4",
    name: "Amit Patil",
    role: "Shop owner",
    rating: 5,
    text: "Reliable housekeeping for our showroom. The floor and glass always look clean when customers walk in.",
    enabled: true,
  },
];

export const defaultState: SiteState = {
  settings: {
    businessName: "SMART & SECURE House Keeping Services",
    shortName: "SMART & SECURE",
    description:
      "SMART & SECURE House Keeping Services provides professional home cleaning, deep cleaning, one-day cleaning and commercial housekeeping with a trained team, proper equipment and affordable packages.",
    phone1: "8796509631",
    phone2: "8857940595",
    email: "",
    address: "",
    serviceArea: "",
    instagram: "",
    facebook: "",
    heroHeading: "SMART & SECURE House Keeping Services",
    heroHeadline: "स्वच्छ घर.. सुंदर घर!",
    heroSubtitle: "Professional Cleaning Services for a Cleaner, Healthier and Happier Living.",
    heroImage: img("hero-cleaning"),
  },
  about: {
    intro:
      "SMART & SECURE House Keeping Services is a professional housekeeping service provider for homes, offices and commercial spaces. From regular home cleaning to deep cleaning and one-day cleaning for 1BHK, 2BHK and 3BHK homes, our team works with care, discipline and the right equipment to deliver a clean and healthy space.",
    mission:
      "To make professional cleaning simple, affordable and dependable for every home and business we serve, so our customers enjoy a cleaner, healthier and happier living.",
    vision:
      "To be a trusted housekeeping partner known for quality work, honest service and well-trained staff.",
    philosophy:
      "स्वच्छ घर.. सुंदर घर! We believe a clean home is a beautiful home. Every job follows a clear checklist, the right method for each surface and attention to the small details that make a space feel truly fresh.",
    team: "Our housekeeping staff are experienced, uniformed and trained in safe cleaning methods. Each job is planned with the right team size and supervised so the work is completed properly and on time.",
    quality:
      "We use professional equipment and suitable cleaning solutions, follow room-wise checklists and review the work with the customer before leaving. If something is missed, we attend to it.",
    whyChoose: [
      "Experienced and trained housekeeping team",
      "Professional cleaning equipment and methods",
      "Residential and commercial expertise",
      "Affordable cleaning packages",
      "One-day cleaning available",
      "Focus on customer satisfaction",
    ],
    image: img("about-team"),
    teamImage: img("team-supervisor"),
  },
  serviceCategories: ["Residential", "Commercial", "Deep Cleaning", "One-Day", "Housekeeping"],
  services,
  packages,
  gallery,
  testimonials,
  enquiries: [],
};
