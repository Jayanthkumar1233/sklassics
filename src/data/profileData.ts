// ==========================================
// Profile Portfolio Sample Data
// ==========================================

import p1 from "@/assets/cards/p1-devportfolio.jpg";
import p2 from "@/assets/cards/p2-designerfolio.jpg";
import p3 from "@/assets/cards/p3-photofolio.jpg";
import p4 from "@/assets/cards/p4-freelancer.jpg";
import p5 from "@/assets/cards/p5-agency.jpg";
import p6 from "@/assets/cards/p6-artist.jpg";
import p11 from "@/assets/cards/p1-datascientist.png";
import p12 from "@/assets/cards/p2-fsd.png";
import p33 from "@/assets/cards/p33-tech.png";
import p66 from "@/assets/cards/p66-doctor.png";
import p7 from "@/assets/cards/p7-marketing.png";
import p8 from "@/assets/cards/p8-software.png";
import p9 from "@/assets/cards/p9-student.png";




export interface ProfileSample {
  id: string;
  name: string;
  description: string;
  category: "developer" | "designer" | "photographer" | "freelancer" | "agency" | "artist";
  url: string;
  badge?: "Popular" | "Trusted" | "Premium" | "Recommended" | "Top Pick" | "New";
  image: string;
}

export const profileSamples: ProfileSample[] = [
  
  {
  id: "p1",
  name: "Data Scientist Portfolio",
  description:
    "Professional data scientist portfolio showcasing machine learning projects, analytics dashboards, research work, and technical expertise.",
  category: "developer",
  url: "https://anirudh-portfolio-gamma.vercel.app/",
  badge: "Top Pick",
  image: p11,
},
{
  id: "p2",
  name: "Tech Student Portfolio",
  description:
    "Modern tech student portfolio with academic achievements, coding projects, certifications, and internship experience.",
  category: "developer",
  url: "https://portfolio2-mauve-gamma.vercel.app/",
  badge: "Popular",
  image: p33,
},
{
  id: "p3",
  name: "Developer Portfolio",
  description:
    "Clean, modern developer portfolio with project showcase, skills timeline, experience history, and GitHub integration.",
  category: "developer",
  url: "https://portfoliodpti.vercel.app/",
  badge: "Trusted",
  image: p1,
},
{
  id: "p4",
  name: "Web Developer Portfolio",
  description:
    "Creative web developer portfolio featuring responsive projects, UI/UX showcases, animations, and frontend expertise.",
  category: "developer",
  url: "https://portfoliosjnya.vercel.app/",
  badge: "Recommended",
  image: p4,
},
{
  id: "p5",
  name: "Fullstack Developer Portfolio",
  description:
    "Advanced fullstack portfolio with backend systems, APIs, database projects, and scalable web application showcases.",
  category: "developer",
  url: "https://portfolio1-seven-beta-94.vercel.app/",
  badge: "Premium",
  image: p12,
},
{
  id: "p6",
  name: "Doctor Portfolio",
  description:
    "Professional medical portfolio website with doctor profile, specializations, patient testimonials, and appointment sections.",
  category: "developer",
  url: "https://doctorportfolio-six.vercel.app/",
  badge: "Elegant",
  image: p66,
},
{
  id: "p7",
  name: "Marketing Portfolio",
  description:
    "Modern marketing portfolio showcasing campaigns, branding strategies, social media growth, and client success stories.",
  category: "developer",
  url: "https://sklassics-sampleportfolio.netlify.app/",
  badge: "Featured",
  image: p7,
},
{
  id: "p8",
  name: "Student Portfolio",
  description:
    "Minimal and professional student portfolio with education details, projects, achievements, and extracurricular activities.",
  category: "developer",
  url: "https://myportfolio-chi-blond.vercel.app/",
  badge: "Modern",
  image: p9,
},
{
  id: "p9",
  name: "Software Engineer Portfolio",
  description:
    "Comprehensive software engineer portfolio featuring system design projects, coding expertise, and professional experience.",
  category: "developer",
  url: "https://portfolioaf-mu.vercel.app/",
  badge: "Luxury",
  image: p8,
},
];

export const profileCategories = ["All", "Developer", "Designer", "Photographer", "Freelancer", "Agency", "Artist"] as const;
