// ==========================================
// Wedding Platform Data
// ==========================================

import h1Img from "@/assets/cards/h1-shaadi.jpg";
import h2Img from "@/assets/cards/h2-wedmegood.jpg";
import h3Img from "@/assets/cards/h3-weddingz.jpg";
import h4Img from "@/assets/cards/h4-bandbaaja.jpg";
import h5Img from "@/assets/cards/h5-shubhbaraat.jpg";
import h6Img from "@/assets/cards/h6-hinduweddings.jpg";
import h7Img from "@/assets/cards/h7-shaadi.png";
import h8Img from "@/assets/cards/h8-shaadi.png";
import h9Img from "@/assets/cards/h9-shaadi.png";
import h10Img from "@/assets/cards/h10-shaadi.png";
import h11Img from "@/assets/cards/h11-shaadi.png";
import h12Img from "@/assets/cards/h12-shaadi.png";
import h13Img from "@/assets/cards/h13-shaadi.png";
import m1Img from "@/assets/cards/m1-muslima.jpg";
import m2Img from "@/assets/cards/m2-nikahforever.jpg";
import m3Img from "@/assets/cards/m3-islamicweddings.jpg";
import m4Img from "@/assets/cards/m4-muzz.jpg";
import m5Img from "@/assets/cards/m5-halfourdeen.jpg";
import m6Img from "@/assets/cards/m6-salams.jpg";
import c1Img from "@/assets/cards/c1-christianmingle.jpg";
import c2Img from "@/assets/cards/c2-christiancafe.jpg";
import c3Img from "@/assets/cards/c3-theknot.jpg";
import c4Img from "@/assets/cards/c4-zola.jpg";
import c5Img from "@/assets/cards/c5-weddingwire.jpg";
import c6Img from "@/assets/cards/c6-joy.jpg";
import c7Img from "@/assets/cards/c7-marriaGE.png";
import c8Img from "@/assets/cards/C8-SHAADI.png";
import c9Img from "@/assets/cards/c9-marriage.png";
import c10Img from "@/assets/cards/c10-marriage.png";

export interface WeddingWebsite {
  id: string;
  name: string;
  description: string;
  category: "hindu" | "muslim" | "christian";
  url: string;
  badge?: "Popular" | "Trusted" | "Premium" | "Recommended" | "Top Pick" | "New";
  image: string;
}

export const weddingWebsites: WeddingWebsite[] = [
  // Hindu Wedding Platforms
  {
  id: "h1",
  name: "Elegant Wedding Invite",
  description:
    "Luxury Hindu wedding invitation website with couple story, event timeline, RSVP section, and elegant traditional design.",
  category: "hindu",
  url: "https://weddingwebiste1.netlify.app/",
  badge: "Popular",
  image: h1Img,
},
{
  id: "h2",
  name: "Royal Wedding Celebration",
  description:
    "Premium wedding website with beautiful animations, wedding schedule, gallery, and personalized invitation experience.",
  category: "hindu",
  url: "https://weddingjyn.vercel.app/",
  badge: "Top Pick",
  image: h2Img,
},
{
  id: "h3",
  name: "Traditional Wedding Website",
  description:
    "Modern Hindu wedding platform featuring event details, venue maps, RSVP forms, and family introductions.",
  category: "hindu",
  url: "https://weddingwebsite2.netlify.app/",
  badge: "Trusted",
  image: h3Img,
},
{
  id: "h4",
  name: "Luxury Wedding Design",
  description:
    "Elegant wedding design with premium layouts, cinematic visuals, countdown timer, and wedding highlights.",
  category: "hindu",
  url: "https://sklassicsweddingdesign6.vercel.app/",
  badge: "Premium",
  image: h4Img,
},
{
  id: "h5",
  name: "Classic Wedding Moments",
  description:
    "Beautiful wedding invitation website with interactive gallery, RSVP system, and modern traditional aesthetics.",
  category: "hindu",
  url: "https://sklassicsweddingdesign5.vercel.app/",
  badge: "Recommended",
  image: h5Img,
},
{
  id: "h6",
  name: "Golden Wedding Invitation",
  description:
    "Sophisticated Hindu wedding template featuring elegant typography, family details, and wedding event timeline.",
  category: "hindu",
  url: "https://sklassicsweddingdesign8.vercel.app/",
  badge: "New",
  image: h6Img,
},
{
  id: "h7",
  name: "Grand Wedding Experience",
  description:
    "Immersive wedding website with luxury UI, smooth transitions, event management, and celebration highlights.",
  category: "hindu",
  url: "https://sklassicsweddingdesignmain.vercel.app/",
  badge: "Featured",
  image: h9Img,
},
{
  id: "h8",
  name: "Wedding Bliss Template",
  description:
    "Creative wedding landing page with RSVP functionality, couple story section, and elegant visual presentation.",
  category: "hindu",
  url: "https://sklassicsweddingdesign2.vercel.app/",
  badge: "Elegant",
  image: h8Img,
},
{
  id: "h9",
  name: "Dream Wedding Showcase",
  description:
    "Traditional-meets-modern wedding website with event countdown, venue information, and interactive design.",
  category: "hindu",
  url: "https://sklassicsweddingdesign1.vercel.app/",
  badge: "Trending",
  image: h13Img,
},
{
  id: "h10",
  name: "Royal Ceremony Website",
  description:
    "Premium wedding invitation platform with luxurious sections, photo gallery, and guest interaction features.",
  category: "hindu",
  url: "https://sklassicsweddingdesign4.vercel.app/",
  badge: "Luxury",
  image: h12Img,
},
{
  id: "h11",
  name: "Forever Together",
  description:
    "Minimal and elegant wedding website with smooth animations, RSVP forms, and memorable storytelling sections.",
  category: "hindu",
  url: "https://sklassicsweddingdesign7.vercel.app/",
  badge: "Modern",
  image: h11Img,
},
  // Muslim Wedding Platforms
 {
  id: "m1",
  name: "Muslima.com",
  description:
    "Trusted Muslim matrimonial platform connecting singles for nikah with faith-based matching.",
  category: "muslim",
  url: "https://muslim-wedding1.vercel.app/",
  badge: "Popular",
  image: m1Img,
},
{
  id: "m2",
  name: "NikahForever.com",
  description:
    "Modern Islamic wedding platform with halal matchmaking and wedding planning resources.",
  category: "muslim",
  url: "https://weddingwebsite3.vercel.app/",
  badge: "Trusted",
  image: m2Img,
},
{
  id: "m3",
  name: "IslamicWeddings.com",
  description:
    "Elegant wedding planning for Muslim ceremonies with vendor listings and venue support.",
  category: "muslim",
  url: "https://muslimweddingdpt.vercel.app/",
  badge: "Recommended",
  image: m3Img,
},
{
  id: "m4",
  name: "Muzz",
  description:
    "Award-winning Muslim matchmaking app with millions of users worldwide for nikah connections.",
  category: "muslim",
  url: "https://muslimweddingdpt1.vercel.app/",
  badge: "Top Pick",
  image: m4Img,
},
{
  id: "m5",
  name: "HalfOurDeen",
  description:
    "Faith-focused matchmaking service designed for practising Muslims seeking meaningful connections.",
  category: "muslim",
  url: "https://muslimweddingjyn.vercel.app/",
  badge: "Premium",
  image: m5Img,
},
{
  id: "m6",
  name: "Salams App",
  description:
    "Modern Muslim dating and wedding app with verified profiles and community-driven matching.",
  category: "muslim",
  url: "https://muslimweddingash.vercel.app/",
  badge: "New",
  image: m6Img,
},
 
  // Christian Wedding Platforms
  
  {
  id: "c1",
  name: "ChristianMingle",
  description:
    "Leading Christian dating and wedding platform for faith-based relationships and marriages.",
  category: "christian",
  url: "https://christianwedding1.vercel.app/",
  badge: "Popular",
  image: c1Img,
},
{
  id: "c2",
  name: "Christian Café",
  description:
    "Award-winning Christian matchmaking with global reach for those seeking faith-based unions.",
  category: "christian",
  url: "https://hearts-and-vows-web.lovable.app/",
  badge: "Trusted",
  image: c2Img,
},
{
  id: "c3",
  name: "The Knot",
  description:
    "Comprehensive wedding planning platform with resources perfect for Christian ceremonies.",
  category: "christian",
  url: "https://chrisweddingjynt.vercel.app/",
  badge: "Top Pick",
  image: c3Img,
},
{
  id: "c4",
  name: "Zola",
  description:
    "Modern wedding platform with registry, planning tools, and vendor discovery for all celebrations.",
  category: "christian",
  url: "https://cristianwedding1.vercel.app/",
  badge: "Premium",
  image: c4Img,
},
{
  id: "c5",
  name: "WeddingWire",
  description:
    "Find venues, photographers, and vendors for beautiful Christian wedding celebrations.",
  category: "christian",
  url: "https://chriswedding1dpt.vercel.app/",
  badge: "Recommended",
  image: c5Img,
},
{
  id: "c6",
  name: "Joy Wedding",
  description:
    "Elegant wedding website builder and planning tools ideal for church-based celebrations.",
  category: "christian",
  url: "https://sacred-vows-studio.vercel.app/",
  badge: "New",
  image: c6Img,
},
{
  id: "c7",
  name: "Sacred Union",
  description:
    "Luxury Christian wedding website with elegant church ceremony layouts, RSVP sections, and romantic storytelling.",
  category: "christian",
  url: "https://christianweddingash.vercel.app/",
  badge: "Elegant",
  image: c7Img,
},
{
  id: "c8",
  name: "Graceful Moments",
  description:
    "Modern Christian wedding invitation platform with beautiful galleries, event timelines, and guest management.",
  category: "christian",
  url: "https://christianweddingash2.vercel.app/",
  badge: "Featured",
  image: c8Img,
},
{
  id: "c9",
  name: "Holy Promise",
  description:
    "Minimal and premium Christian wedding website showcasing ceremonies, couple stories, and celebration highlights.",
  category: "christian",
  url: "https://christianweddingash3.vercel.app/",
  badge: "Luxury",
  image: c9Img,
},
{
  id: "c10",
  name: "Blessed Together",
  description:
    "Elegant church wedding template with interactive invitations, wedding schedules, and memorable event sections.",
  category: "christian",
  url: "https://christaf.vercel.app/",
  badge: "Modern",
  image: c10Img,
},
];

// ==========================================
// Services Data (Works Page)
// ==========================================

export interface WeddingService {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "Planning" | "Design" | "Photography" | "Decor" | "Catering" | "Beauty" | "Travel" | "Consultation";
  highlights: string[];
}

export const weddingServices: WeddingService[] = [
  {
    id: "s1",
    title: "Venue Discovery & Support",
    description: "Find the perfect venue for your celebration with our curated listings and expert guidance.",
    icon: "MapPin",
    category: "Planning",
    highlights: ["Curated venue listings", "Virtual tours", "Budget comparison"],
  },
  {
    id: "s2",
    title: "Invitation Design",
    description: "Elegant wedding invitation designs that reflect your story and cultural traditions.",
    icon: "Mail",
    category: "Design",
    highlights: ["Custom designs", "Digital & print", "Multi-language support"],
  },
  {
    id: "s3",
    title: "Décor Planning",
    description: "Transform your venue into a breathtaking celebration space with expert décor planning.",
    icon: "Palette",
    category: "Decor",
    highlights: ["Theme conceptualization", "Floral arrangements", "Lighting design"],
  },
  {
    id: "s4",
    title: "Photography Support",
    description: "Connect with top wedding photographers who capture every precious moment beautifully.",
    icon: "Camera",
    category: "Photography",
    highlights: ["Pre-wedding shoots", "Candid photography", "Cinematic videos"],
  },
  {
    id: "s5",
    title: "Catering Coordination",
    description: "From traditional feasts to modern menus, find the perfect culinary experience for your guests.",
    icon: "UtensilsCrossed",
    category: "Catering",
    highlights: ["Multi-cuisine options", "Dietary accommodations", "Tasting sessions"],
  },
  {
    id: "s6",
    title: "Makeup & Styling",
    description: "Look your absolute best with our network of talented makeup artists and stylists.",
    icon: "Sparkles",
    category: "Beauty",
    highlights: ["Bridal makeup", "Groom styling", "Family packages"],
  },
  {
    id: "s7",
    title: "Event Planning",
    description: "Comprehensive wedding planning services to ensure your day is seamless and memorable.",
    icon: "CalendarHeart",
    category: "Planning",
    highlights: ["Timeline management", "Vendor coordination", "Day-of management"],
  },
  {
    id: "s8",
    title: "Honeymoon Guidance",
    description: "Plan the perfect post-wedding getaway with our travel partners and curated destinations.",
    icon: "Plane",
    category: "Travel",
    highlights: ["Destination packages", "Budget planning", "Couple experiences"],
  },
  {
    id: "s9",
    title: "Wedding Consultation",
    description: "Get personalized advice from our wedding experts who understand diverse cultural traditions.",
    icon: "MessageCircleHeart",
    category: "Consultation",
    highlights: ["One-on-one sessions", "Cultural guidance", "Budget optimization"],
  },
];

// ==========================================
// Testimonials
// ==========================================

export interface Testimonial {
  id: string;
  name: string;
  feedback: string;
  rating: number;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya & Arjun Sharma",
    feedback: "Sklassics Wedding Connect helped us discover the perfect platform for our Hindu wedding. The curated selection saved us weeks of research!",
    rating: 5,
    role: "Couple, Mumbai",
  },
  {
    id: "t2",
    name: "Fatima & Ahmed Khan",
    feedback: "We found amazing nikah planning resources through this platform. The multi-faith approach is truly respectful and helpful.",
    rating: 5,
    role: "Couple, Delhi",
  },
  {
    id: "t3",
    name: "Sarah & David Thomas",
    feedback: "The Works section connected us with incredible vendors for our church wedding. Highly recommend for any couple planning their special day.",
    rating: 5,
    role: "Couple, Bangalore",
  },
  {
    id: "t4",
    name: "Meera Patel",
    feedback: "As a wedding planner, I regularly recommend Sklassics to my clients. It's the most comprehensive multi-community wedding resource I've found.",
    rating: 5,
    role: "Wedding Planner",
  },
];

// ==========================================
// Features Data
// ==========================================

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export const features: Feature[] = [
  { title: "Verified Platforms", description: "Every listed platform is reviewed and verified for authenticity and quality.", icon: "ShieldCheck" },
  { title: "Easy Discovery", description: "Effortlessly browse and compare wedding platforms with our intuitive interface.", icon: "Search" },
  { title: "Multi-Faith Coverage", description: "Respectfully covering Hindu, Muslim, and Christian wedding services under one roof.", icon: "Heart" },
  { title: "Premium Guidance", description: "Expert consultation to help you choose the right platform and services.", icon: "Award" },
  { title: "Fast Contact", description: "Reach out to any platform or service with just one click from our website.", icon: "Zap" },
  { title: "Trusted Experience", description: "Thousands of happy couples have started their journey through our platform.", icon: "Users" },
];

// ==========================================
// Process Steps
// ==========================================

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export const processSteps: ProcessStep[] = [
  { step: 1, title: "Browse Categories", description: "Explore wedding platforms organized by faith and service type.", icon: "LayoutGrid" },
  { step: 2, title: "Compare Platforms", description: "Review details, ratings, and offerings of each platform.", icon: "GitCompareArrows" },
  { step: 3, title: "Contact or Visit", description: "Reach out directly or visit the platform website instantly.", icon: "ExternalLink" },
  { step: 4, title: "Start Planning", description: "Begin your dream wedding celebration with confidence.", icon: "PartyPopper" },
];

// ==========================================
// FAQ Data
// ==========================================

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "How do I choose the right wedding platform?",
    answer: "We recommend browsing our curated categories by faith (Hindu, Muslim, Christian) and comparing features. Each listing includes a description and direct link so you can explore further.",
  },
  {
    question: "Can I get help with finding vendors?",
    answer: "Absolutely! Our Works section connects you with venue, décor, photography, catering, and many other wedding service providers. You can also reach out through our Contact page for personalized recommendations.",
  },
  {
    question: "Do you support all communities?",
    answer: "Yes, Sklassics Wedding Connect is designed to respectfully serve Hindu, Muslim, Christian, interfaith, and other wedding traditions. We believe every celebration deserves the best resources.",
  },
  {
    question: "Can I request custom wedding assistance?",
    answer: "Of course! Use our Contact page to submit your requirements, and our team will provide personalized guidance tailored to your needs, budget, and cultural preferences.",
  },
  {
    question: "Are the listed websites free to use?",
    answer: "Our platform is free to browse. The external websites listed have their own terms and pricing. We provide direct links for you to explore each platform independently.",
  },
  {
    question: "How often are new platforms added?",
    answer: "We regularly review and add new wedding platforms and services. Check our 'Latest Additions' section for the newest listings.",
  },
];

// ==========================================
// Stats
// ==========================================

export const stats = [
  { label: "Wedding Platforms Listed", value: 120, suffix: "+" },
  { label: "Happy Visitors", value: 25000, suffix: "+" },
  { label: "Partner Services", value: 85, suffix: "+" },
  { label: "Consultation Requests", value: 3200, suffix: "+" },
];

// ==========================================
// Showcase Themes (Works Page)
// ==========================================

export interface ShowcaseTheme {
  title: string;
  description: string;
  gradient: string;
}

export const showcaseThemes: ShowcaseTheme[] = [
  { title: "Royal Wedding", description: "Opulent décor with regal themes for a majestic celebration", gradient: "from-cyan-dark to-secondary" },
  { title: "Minimal Wedding", description: "Clean elegance with understated beauty and modern touches", gradient: "from-muted to-background" },
  { title: "Traditional Wedding", description: "Honoring cultural rituals with authentic ceremonial grandeur", gradient: "from-primary to-cyan-dark" },
  { title: "Luxury Reception", description: "Extravagant dinner parties with exquisite culinary experiences", gradient: "from-secondary to-navy-lighter" },
  { title: "Destination Wedding", description: "Breathtaking locations that create unforgettable memories", gradient: "from-cyan to-primary" },
];
