// ==========================================
// Portfolio / Works Showcase Data
// ==========================================

import w1Img from "@/assets/works/w1-hostel.jpg";
import w2Img from "@/assets/works/w2-hotel.jpg";
import w3Img from "@/assets/works/w3-quiz.jpg";
import w4Img from "@/assets/works/w4-aiinterview.jpg";
import w5Img from "@/assets/works/w5-loan.jpg";
import w6Img from "@/assets/works/w6-easyfindride.jpg";
import w7Img from "@/assets/works/w7-ecommerce.jpg";
import w8Img from "@/assets/works/w8-fooddelivery.jpg";
import w9Img from "@/assets/works/w9-realestate.jpg";
import w10Img from "@/assets/works/w10-fitness.jpg";
import w11Img from "@/assets/works/w11-education.jpg";
import w12Img from "@/assets/works/w12-wedding.jpg";

export type ProjectCategory = "All" | "Web App" | "Platform" | "SaaS" | "Mobile Web" | "Dashboard";

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  tags: string[];
  image: string;
  status: "Live" | "In Progress" | "Completed";
  year: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "w1",
    title: "HostelHub",
    subtitle: "Hostel Booking Platform",
    description: "A modern hostel booking platform with real-time bed availability, traveler reviews, room comparisons, and seamless reservation management.",
    category: "Platform",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: w1Img,
    status: "Live",
    year: "2024",
  },
  {
    id: "w2",
    title: "LuxStay Hotels",
    subtitle: "Premium Hotel Booking",
    description: "Luxury hotel reservation system featuring suite galleries, dynamic pricing, guest dashboards, and multi-property management.",
    category: "Web App",
    tags: ["React", "TypeScript", "PostgreSQL", "Tailwind"],
    image: w2Img,
    status: "Live",
    year: "2024",
  },
  {
    id: "w3",
    title: "QuizMaster Pro",
    subtitle: "Interactive Quiz Platform",
    description: "Gamified online quiz platform with real-time leaderboards, timed challenges, category-based quizzes, and detailed analytics.",
    category: "SaaS",
    tags: ["React", "Firebase", "Framer Motion", "WebSocket"],
    image: w3Img,
    status: "Live",
    year: "2024",
  },
  {
    id: "w4",
    title: "InterviewAI",
    subtitle: "AI-Powered Interview Prep",
    description: "AI-driven interview preparation platform with video mock interviews, real-time feedback, scoring analytics, and personalized coaching.",
    category: "SaaS",
    tags: ["React", "OpenAI", "Python", "WebRTC"],
    image: w4Img,
    status: "Live",
    year: "2025",
  },
  {
    id: "w5",
    title: "LoanEase",
    subtitle: "Loan & Finance Manager",
    description: "Comprehensive fintech dashboard with EMI calculators, loan comparison tools, application tracking, and credit score insights.",
    category: "Dashboard",
    tags: ["React", "Chart.js", "Node.js", "Supabase"],
    image: w5Img,
    status: "Live",
    year: "2024",
  },
  {
    id: "w6",
    title: "EasyFindRide",
    subtitle: "Ride Sharing Platform",
    description: "Smart carpooling and ride-sharing platform with route matching, real-time tracking, driver profiles, and in-app payments.",
    category: "Platform",
    tags: ["React", "Google Maps", "Socket.io", "Stripe"],
    image: w6Img,
    status: "Live",
    year: "2025",
  },
  {
    id: "w7",
    title: "ShopVault",
    subtitle: "E-Commerce Storefront",
    description: "Full-featured e-commerce platform with product catalogs, smart search, cart management, wishlists, and payment gateway integration.",
    category: "Web App",
    tags: ["React", "Next.js", "Stripe", "Algolia"],
    image: w7Img,
    status: "Completed",
    year: "2024",
  },
  {
    id: "w8",
    title: "FoodDash",
    subtitle: "Food Delivery App",
    description: "Restaurant ordering and delivery platform with menu management, real-time order tracking, driver assignment, and ratings system.",
    category: "Mobile Web",
    tags: ["React", "Node.js", "MongoDB", "Mapbox"],
    image: w8Img,
    status: "Live",
    year: "2025",
  },
  {
    id: "w9",
    title: "PropFinder",
    subtitle: "Real Estate Listings",
    description: "Premium property listing platform with map-based search, virtual tours, mortgage calculator, and agent connection system.",
    category: "Platform",
    tags: ["React", "PostgreSQL", "Mapbox", "Cloudinary"],
    image: w9Img,
    status: "Live",
    year: "2024",
  },
  {
    id: "w10",
    title: "FitZone",
    subtitle: "Fitness & Gym Platform",
    description: "Gym membership and fitness tracking platform with workout plans, trainer profiles, class scheduling, and progress analytics.",
    category: "Web App",
    tags: ["React", "Firebase", "Chart.js", "Tailwind"],
    image: w10Img,
    status: "Completed",
    year: "2024",
  },
  {
    id: "w11",
    title: "LearnFlow",
    subtitle: "E-Learning Platform",
    description: "Online education platform with video courses, progress tracking, quizzes, certificates, and student-teacher interaction.",
    category: "SaaS",
    tags: ["React", "Node.js", "AWS", "Stripe"],
    image: w11Img,
    status: "Live",
    year: "2025",
  },
  {
    id: "w12",
    title: "Sklassics Wedding",
    subtitle: "Wedding Planning Suite",
    description: "Multi-faith wedding planning platform with vendor discovery, venue galleries, RSVP management, and ceremony coordination.",
    category: "Platform",
    tags: ["React", "Supabase", "Framer Motion", "Tailwind"],
    image: w12Img,
    status: "Live",
    year: "2025",
  },
];

export const projectCategories: ProjectCategory[] = ["All", "Web App", "Platform", "SaaS", "Mobile Web", "Dashboard"];

export const portfolioStats = [
  { label: "Projects Delivered", value: 50, suffix: "+" },
  { label: "Happy Clients", value: 120, suffix: "+" },
  { label: "Technologies Used", value: 30, suffix: "+" },
  { label: "Years Experience", value: 5, suffix: "+" },
];
