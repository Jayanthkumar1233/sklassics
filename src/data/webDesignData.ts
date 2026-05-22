// ==========================================
// Website Design Sample Data
// ==========================================

import d1 from "@/assets/cards/d1-restaurant.jpg";
import d2 from "@/assets/cards/d2-saas.jpg";
//import d3 from "@/assets/cards/d3-healthcare.jpg";
import d9 from "@/assets/cards/d9-realestate.png";
import d4 from "@/assets/cards/d4-lawfirm.jpg";
import d5 from "@/assets/cards/d5-gym.jpg";
import d6 from "@/assets/cards/d6-travel.jpg";
import d7 from "@/assets/cards/d7-business.png";
import d8 from "@/assets/cards/d8-ecommerce.png";

export interface WebDesignSample {
  id: string;
  name: string;
  description: string;
  category: "restaurant" | "saas" | "healthcare" | "corporate" | "fitness" | "travel";
  url: string;
  badge?: "Popular" | "Trusted" | "Premium" | "Recommended" | "Top Pick" | "New";
  image: string;
}

export const webDesignSamples: WebDesignSample[] = [
 {
  id: "d1",
  name: "Restaurant Website",
  description:
    "Luxury restaurant website with interactive menu, reservation system, chef gallery, and food photography showcase.",
  category: "restaurant",
  url: "https://sklassicsrestaurant.netlify.app/",
  badge: "Top Pick",
  image: d1,
},
{
  id: "d2",
  name: "SaaS Landing Page",
  description:
    "High-converting SaaS landing page with pricing tables, feature highlights, testimonials, and CTA sections.",
  category: "saas",
  url: "https://sklassicssaas.vercel.app/",
  badge: "Popular",
  image: d2,
},
{
  id: "d3",
  name: "Business Website",
  description:
    "Professional business website with company overview, service sections, client testimonials, team showcase, and lead generation contact forms.",
  category: "healthcare",
  url: "https://businessprofile-blush.vercel.app/",
  badge: "Trusted",
  image: d7,
},
{
  id: "d4",
  name: "Law Firm Website",
  description:
    "Corporate law firm website with attorney profiles, practice areas, case results, and professional contact forms.",
  category: "corporate",
  url: "https://sklassicslawyerwebsite.netlify.app/",
  badge: "Premium",
  image: d4,
},
{
  id: "d5",
  name: "Gym & Fitness Website",
  description:
    "Energetic gym website with class schedules, trainer profiles, membership pricing, and workout gallery.",
  category: "fitness",
  url: "https://sklassicsgymwebsite.netlify.app/",
  badge: "Recommended",
  image: d5,
},
{
  id: "d6",
  name: "Travel Agency Website",
  description:
    "Adventure travel website with destination cards, trip packages, booking system, and stunning travel photography.",
  category: "travel",
  url: "https://travelagency-pi-five.vercel.app/",
  badge: "New",
  image: d6,
},
{
  id: "d7",
  name: "Real Estate Website",
  description:
    "Modern real estate website with featured properties, agent profiles, property search, and inquiry forms.",
  category: "realestate",
  url: "https://skalssicsrealestate.netlify.app/",
  badge: "Featured",
  image: d9,
},
{
  id: "d8",
  name: "Premium Ecommerce Website",
  description:
    "Modern e-commerce website with product listings, shopping cart, secure checkout, customer reviews, and responsive online store experience.",
  category: "restaurant",
  url: "https://premium-pixel-pantry.vercel.app/",
  badge: "Luxury",
  image: d8,
},
];

export const webDesignCategories = ["All", "Restaurant", "SaaS", "Healthcare", "Corporate", "Fitness", "Travel"] as const;
