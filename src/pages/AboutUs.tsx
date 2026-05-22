import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, MapPin, Mail, Phone, Building2, Target, Eye, Heart,
  Shield, Lightbulb, Award, Users, Star, Zap, CheckCircle2, ArrowRight,
  Sparkles, Globe, Headphones, Palette, Code2, Rocket, X, ChevronLeft,
  Quote, Gem, TrendingUp, Handshake, Clock, BadgeCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedCounter from "@/components/AnimatedCounter";

// Gallery images
import w1 from "@/assets/works/w1-hostel.jpg";
import w2 from "@/assets/works/w2-hotel.jpg";
import w3 from "@/assets/works/w3-quiz.jpg";
import w4 from "@/assets/works/w4-aiinterview.jpg";
import w5 from "@/assets/works/w5-loan.jpg";
import w6 from "@/assets/works/w6-easyfindride.jpg";
import w7 from "@/assets/works/w7-ecommerce.jpg";
import w8 from "@/assets/works/w8-fooddelivery.jpg";
import w9 from "@/assets/works/w9-realestate.jpg";
import w10 from "@/assets/works/w10-fitness.jpg";
import w11 from "@/assets/works/w11-education.jpg";
import w12 from "@/assets/works/w12-wedding.jpg";

import companyOffice from "@/assets/company/company-office.jpg";
import workshopSeminar from "@/assets/company/workshop-seminar.jpg";
import teamPhoto from "@/assets/company/team-photo.jpg";
import codingWorkshop from "@/assets/company/coding-workshop.jpg";
import officeReception from "@/assets/company/office-reception.jpg";
import awardCeremony from "@/assets/company/award-ceremony.jpg";
import teamMeeting from "@/assets/company/team-meeting.jpg";
import trainingSession from "@/assets/company/training-session.jpg";

/* ─── Scoped CSS for hover/pseudo-element effects ─── */
const ScopedStyles = () => (
  <style>{`
    .about-glass-card {
      border-radius: 0.75rem;
      border: 1px solid hsl(215 30% 18% / 0.5);
      background: hsl(215 45% 10% / 0.8);
      backdrop-filter: blur(16px);
      box-shadow: 0 4px 24px -4px hsl(215 50% 3% / 0.5);
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .about-glass-card:hover {
      box-shadow: 0 12px 40px -8px hsl(0 75% 45% / 0.2);
      transform: translateY(-4px);
      border-color: hsl(0 75% 45% / 0.4);
    }
    .about-btn-premium {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      border-radius: 9999px;
      padding: 0.75rem 2rem;
      font-weight: 500;
      transition: all 0.3s;
      overflow: hidden;
      background-image: linear-gradient(135deg, hsl(0 75% 45%), hsl(0 80% 60%));
      color: hsl(0 0% 98%);
      box-shadow: 0 8px 32px -8px hsl(0 75% 45% / 0.3);
    }
    .about-btn-premium:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 40px -8px hsl(0 75% 45% / 0.5);
    }
    .about-btn-premium::after {
      content: '';
      position: absolute;
      inset: 0;
      opacity: 0;
      transition: opacity 0.3s;
      background: linear-gradient(105deg, transparent 40%, hsl(0 0% 100% / 0.3) 45%, hsl(0 0% 100% / 0.5) 50%, hsl(0 0% 100% / 0.3) 55%, transparent 60%);
    }
    .about-btn-premium:hover::after {
      opacity: 1;
      animation: about-shine 0.6s ease-out;
    }
    @keyframes about-shine {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
    .about-btn-outline {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      border-radius: 9999px;
      padding: 0.75rem 2rem;
      font-weight: 500;
      transition: all 0.3s;
      border: 2px solid hsl(0 75% 45%);
      color: hsl(210 20% 95%);
    }
    .about-btn-outline:hover {
      background: hsl(0 75% 45% / 0.1);
      transform: translateY(-2px);
    }
    .about-gradient-text {
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-image: linear-gradient(135deg, hsl(0 75% 45%), hsl(0 80% 60%));
    }
    .about-section-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      border-radius: 9999px;
      padding: 0.375rem 1rem;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      background: hsl(0 75% 45% / 0.1);
      color: hsl(0 80% 60%);
      border: 1px solid hsl(0 75% 45% / 0.2);
    }
    .about-section-title {
      font-size: clamp(1.875rem, 4vw, 3rem);
      font-weight: 700;
      line-height: 1.15;
      font-family: 'Playfair Display', serif;
      color: hsl(210 20% 95%);
    }
    .about-section-subtitle {
      font-size: clamp(1rem, 2vw, 1.125rem);
      max-width: 42rem;
      margin-left: auto;
      margin-right: auto;
      line-height: 1.625;
      color: hsl(210 15% 55%);
    }
    .about-divider {
      width: 100%;
      height: 1px;
      background: linear-gradient(90deg, transparent, hsl(0 75% 45% / 0.3), transparent);
    }
  `}</style>
);

const floatingShapeClass = "absolute rounded-full opacity-20 blur-3xl pointer-events-none";

/* ─── Local SectionHeader ─── */
const SectionHead = ({ badge, title, subtitle }: { badge?: string; title: string; subtitle?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6 }}
    className="mb-12 text-center"
  >
    {badge && <span className="about-section-badge mb-4 inline-block">{badge}</span>}
    <h2 className="about-section-title mb-4">{title}</h2>
    {subtitle && <p className="about-section-subtitle">{subtitle}</p>}
  </motion.div>
);

const Divider = () => <div className="about-divider" />;

const GlassCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`about-glass-card ${className}`}>{children}</div>
);

const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="about-gradient-text">{children}</span>
);

/* ─── Data ─── */

const galleryImages = [
  { src: w1, title: "Hostel Booking" }, { src: w2, title: "Hotel Management" },
  { src: w3, title: "Quiz Platform" }, { src: w4, title: "AI Interview" },
  { src: w5, title: "Loan Services" }, { src: w6, title: "Ride Sharing" },
  { src: w7, title: "E-Commerce" }, { src: w8, title: "Food Delivery" },
  { src: w9, title: "Real Estate" }, { src: w10, title: "Fitness App" },
  { src: w11, title: "Education Portal" }, { src: w12, title: "Wedding Platform" },
];

const companyGalleryImages = [
  { src: companyOffice, title: "Our Office Space", category: "Office" },
  { src: officeReception, title: "Reception & Lobby", category: "Office" },
  { src: teamPhoto, title: "Our Team", category: "Team" },
  { src: teamMeeting, title: "Strategy Meeting", category: "Team" },
  { src: workshopSeminar, title: "Tech Seminar", category: "Workshop" },
  { src: codingWorkshop, title: "Coding Workshop", category: "Workshop" },
  { src: trainingSession, title: "Training Session", category: "Workshop" },
  { src: awardCeremony, title: "Award Ceremony", category: "Events" },
];

const values = [
  { icon: <Lightbulb className="h-6 w-6" />, title: "Innovation", desc: "Pushing boundaries with creative, cutting-edge digital solutions." },
  { icon: <Shield className="h-6 w-6" />, title: "Trust", desc: "Building lasting relationships through transparency and reliability." },
  { icon: <Award className="h-6 w-6" />, title: "Quality", desc: "Delivering excellence in every project, every detail, every time." },
  { icon: <Heart className="h-6 w-6" />, title: "Commitment", desc: "Dedicated to your success with unwavering focus and support." },
  { icon: <Eye className="h-6 w-6" />, title: "Transparency", desc: "Open communication and honest processes you can count on." },
  { icon: <Star className="h-6 w-6" />, title: "Excellence", desc: "Striving for the highest standards in everything we create." },
];

const whyChooseUs = [
  { icon: <Users className="h-6 w-6" />, title: "Customer Focus", desc: "Your needs drive every decision we make." },
  { icon: <Gem className="h-6 w-6" />, title: "Quality Solutions", desc: "Premium digital products built to perform." },
  { icon: <Zap className="h-6 w-6" />, title: "Modern Approach", desc: "Latest technologies for future-ready results." },
  { icon: <Headphones className="h-6 w-6" />, title: "Reliable Support", desc: "Dedicated assistance throughout your journey." },
];

const approachSteps = [
  { icon: <Target className="h-6 w-6" />, title: "Understand", desc: "Deep dive into your goals, audience, and business needs." },
  { icon: <Palette className="h-6 w-6" />, title: "Plan", desc: "Strategic blueprints and creative design direction." },
  { icon: <Code2 className="h-6 w-6" />, title: "Execute", desc: "Building with precision using modern tech stacks." },
  { icon: <Headphones className="h-6 w-6" />, title: "Support", desc: "Ongoing maintenance, updates, and dedicated care." },
];

const highlights = [
  { icon: <Users className="h-5 w-5" />, label: "Professional Team" },
  { icon: <Lightbulb className="h-5 w-5" />, label: "Creative Thinking" },
  { icon: <CheckCircle2 className="h-5 w-5" />, label: "Client Satisfaction" },
  { icon: <Code2 className="h-5 w-5" />, label: "Modern Technology" },
  { icon: <Headphones className="h-5 w-5" />, label: "Strong Support" },
];

const storyTimeline = [
  { year: "Founded", title: "The Beginning", desc: "SKLASSICS TECHNOLOGIES PVT LTD was established with a vision to deliver professional digital and business solutions that empower brands and businesses across India." },
  { year: "Growth", title: "Expanding Horizons", desc: "We expanded our service offerings to include web design, wedding platforms, portfolio creation, and custom software solutions for diverse industries." },
  { year: "Innovation", title: "Embracing Technology", desc: "Adopting cutting-edge technologies and modern frameworks to deliver high-performance, scalable, and visually stunning digital experiences." },
  { year: "Today", title: "Trusted Partner", desc: "Today, we stand as a trusted technology partner for businesses and individuals, known for quality, innovation, and customer-centric solutions." },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" as const },
  transition: { duration: 0.6 },
};

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const staggerChild = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

/* ─── Colors ─── */
const c = {
  bg: "hsl(215 50% 7%)",
  fg: "hsl(210 20% 95%)",
  card: "hsl(215 45% 10%)",
  muted: "hsl(215 40% 13%)",
  mutedFg: "hsl(210 15% 55%)",
  primary: "hsl(0 75% 45%)",
  primaryFg: "hsl(0 0% 98%)",
  border: "hsl(215 30% 18%)",
  input: "hsl(215 35% 15%)",
};

const AboutUs = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxSource, setLightboxSource] = useState<"project" | "company">("project");
  const [companyFilter, setCompanyFilter] = useState<string>("All");

  const activeLightboxImages = lightboxSource === "company" ? companyGalleryImages : galleryImages;

  const openLightbox = (i: number, source: "project" | "company" = "project") => { setLightboxSource(source); setLightboxIndex(i); };
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((p) => (p !== null ? (p - 1 + activeLightboxImages.length) % activeLightboxImages.length : null));
  const nextImage = () => setLightboxIndex((p) => (p !== null ? (p + 1) % activeLightboxImages.length : null));

  const companyCategories = ["All", "Office", "Team", "Workshop", "Events"];
  const filteredCompanyImages = companyFilter === "All" ? companyGalleryImages : companyGalleryImages.filter(img => img.category === companyFilter);

  return (
    <div className="min-h-screen" style={{ background: c.bg, color: c.fg, fontFamily: "'DM Sans', sans-serif" }}>
      <ScopedStyles />
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden pt-28 pb-24 min-h-[85vh] flex items-center">
        <div className={floatingShapeClass} style={{ top: 40, right: 40, height: 384, width: 384, background: `${c.primary}25`, animation: "float 8s ease-in-out infinite" }} />
        <div className={floatingShapeClass} style={{ bottom: -80, left: -80, height: 320, width: 320, background: `${c.primary}14`, animation: "pulse-glow 6s ease-in-out infinite" }} />
        <div className={floatingShapeClass} style={{ top: "33%", left: "25%", height: 256, width: 256, background: `${c.primary}0d`, animation: "pulse-glow 10s ease-in-out infinite 2s" }} />
        <div className={floatingShapeClass} style={{ top: 80, left: "60%", height: 192, width: 192, background: `${c.primary}1a`, animation: "float 12s ease-in-out infinite 1s" }} />
        <div className={floatingShapeClass} style={{ bottom: 40, right: "30%", height: 224, width: 224, background: `${c.primary}0f`, animation: "pulse-glow 8s ease-in-out infinite 3s" }} />

        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(${c.fg} 1px, transparent 1px), linear-gradient(90deg, ${c.fg} 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }} />

        {Array.from({ length: 20 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2, height: Math.random() * 4 + 2,
              left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
              background: `${c.primary}33`,
            }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: Math.random() * 4 + 3, repeat: Infinity, delay: Math.random() * 3, ease: "easeInOut" }}
          />
        ))}

        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width: 500, height: 500, border: `1px solid ${c.primary}1a` }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width: 700, height: 700, border: `1px solid ${c.primary}0d` }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width: 900, height: 900, border: `1px solid ${c.primary}08` }}
          animate={{ scale: [1, 1.03, 1], opacity: [0.03, 0.1, 0.03] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

        {[
          { src: w1, x: "2%", y: "12%", w: "180px", rotate: -8, delay: 0.3 },
          { src: w7, x: "72%", y: "8%", w: "170px", rotate: 5, delay: 0.5 },
          { src: w9, x: "78%", y: "55%", w: "160px", rotate: -4, delay: 0.7 },
          { src: w12, x: "0%", y: "58%", w: "175px", rotate: 6, delay: 0.9 },
        ].map((img, i) => (
          <motion.div key={i} className="absolute hidden lg:block z-[5]" style={{ left: img.x, top: img.y, width: img.w }}
            initial={{ opacity: 0, scale: 0.7, rotate: img.rotate - 10 }}
            animate={{ opacity: 1, scale: 1, rotate: img.rotate }}
            transition={{ delay: img.delay, duration: 0.8, type: "spring", stiffness: 100 }}
          >
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }} className="relative group">
              <div className="overflow-hidden rounded-xl shadow-lg transition-all duration-500" style={{ border: `1px solid ${c.border}66` }}>
                <img src={img.src} alt="Project showcase" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(to top, ${c.bg}99, transparent)` }} />
              </div>
            </motion.div>
          </motion.div>
        ))}

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mb-8 flex items-center justify-center gap-2 text-sm" style={{ color: c.mutedFg }}>
              <Link to="/" className="transition-colors hover:opacity-80" style={{ color: c.mutedFg }}>Home</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium" style={{ color: c.fg }}>About Us</span>
            </div>
          </motion.div>

          <motion.span
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="about-section-badge mb-8 inline-flex"
          >
            <Building2 className="h-3 w-3" /> About Us
          </motion.span>

          <div className="overflow-hidden mb-6">
            <motion.h1
              className="mx-auto max-w-5xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
            >
              <motion.span initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="inline-block">
                About{" "}
              </motion.span>
              <motion.span initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="inline-block">
                <GradientText>SKLASSICS</GradientText>
              </motion.span>
              <br className="hidden sm:block" />
              <motion.span initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="inline-block">
                {" "}<GradientText>TECHNOLOGIES PVT LTD</GradientText>
              </motion.span>
            </motion.h1>
          </div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
            className="mx-auto max-w-2xl text-base md:text-lg leading-relaxed mb-10" style={{ color: c.mutedFg }}>
            A trusted technology and service brand delivering innovative digital solutions, creative designs, and professional business services across India.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-10">
            {[
              { value: "50+", label: "Projects Delivered" },
              { value: "30+", label: "Happy Clients" },
              { value: "3+", label: "Years Experience" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 + i * 0.1, type: "spring", stiffness: 200 }} className="text-center group">
                <div className="text-2xl md:text-3xl font-bold group-hover:scale-110 transition-transform about-gradient-text" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm mt-1" style={{ color: c.mutedFg }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="about-btn-premium">
              Get In Touch <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/works" className="about-btn-outline">
              Explore Our Work
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="mt-16">
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto w-6 h-10 rounded-full flex items-start justify-center p-1.5" style={{ border: `2px solid ${c.mutedFg}4d` }}>
              <motion.div animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full" style={{ background: c.primary }} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ WHO WE ARE ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHead badge="Introduction" title="Who We Are" subtitle="Innovative, reliable, modern, and customer-focused — that's the foundation of everything we do." />
          <motion.div {...fadeUp}>
            <GlassCard className="mx-auto max-w-3xl p-8 md:p-12 text-center">
              <p className="leading-relaxed text-sm md:text-base" style={{ color: c.mutedFg }}>
                SKLASSICS TECHNOLOGIES PVT LTD is a forward-thinking technology company committed to transforming ideas into impactful digital experiences. We specialize in professional web design, software development, wedding platforms, portfolio creation, and comprehensive business solutions.
              </p>
              <p className="mt-4 leading-relaxed text-sm md:text-base" style={{ color: c.mutedFg }}>
                Quality, trust, and customer satisfaction are the pillars of our business. We believe in building lasting relationships with our clients through transparent communication, reliable delivery, and solutions that genuinely make a difference.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ COMPANY PROFILE ═══════════════ */}
      <section className="py-20" style={{ background: `${c.muted}33` }}>
        <div className="container mx-auto px-4">
          <SectionHead badge="Profile" title="Our Company Profile" subtitle="Everything you need to know about SKLASSICS TECHNOLOGIES PVT LTD at a glance." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mx-auto max-w-5xl grid gap-6 md:grid-cols-3">
            <motion.div variants={staggerChild}>
              <GlassCard className="p-6 text-center group">
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                  <Building2 className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Company Name</h3>
                <p className="text-sm font-semibold" style={{ color: c.fg }}>SKLASSICS TECHNOLOGIES PVT LTD</p>
              </GlassCard>
            </motion.div>
            <motion.div variants={staggerChild}>
              <GlassCard className="p-6 text-center group">
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                  <MapPin className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Registered Office</h3>
                <p className="text-sm leading-relaxed" style={{ color: c.mutedFg }}>
                  H.no 1-3-20/1/34, Rajiv Enclave<br />Kapra, Yapral, ECIL<br />Hyderabad, Secunderabad<br />Telangana, India — 500062
                </p>
              </GlassCard>
            </motion.div>
            <motion.div variants={staggerChild}>
              <GlassCard className="p-6 text-center group">
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                  <Phone className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Get in Touch</h3>
                <div className="space-y-2 text-sm">
                  <a href="mailto:info@sklassics.com" className="flex items-center justify-center gap-2 transition-colors hover:opacity-80" style={{ color: c.mutedFg }}>
                    <Mail className="h-4 w-4" /> info@sklassics.com
                  </a>
                  <a href="tel:6305490580" className="flex items-center justify-center gap-2 transition-colors hover:opacity-80" style={{ color: c.mutedFg }}>
                    <Phone className="h-4 w-4" /> 6305490580
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ OUR STORY ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHead badge="Journey" title="Our Story" subtitle="From a bold idea to a trusted technology brand — here's how we got here." />
          <div className="mx-auto max-w-3xl relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px" style={{ background: "hsl(215 30% 18% / 0.5)" }} />
            {storyTimeline.map((item, i) => (
              <motion.div key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className={`relative mb-10 flex flex-col md:flex-row ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-start`}
              >
                <div className={`md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"} pl-14 md:pl-0`}>
                  <span className="about-section-badge mb-2 inline-block text-[10px]">{item.year}</span>
                  <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: c.mutedFg }}>{item.desc}</p>
                </div>
                <div className="absolute left-4 md:left-1/2 top-2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full" style={{ border: `2px solid ${c.primary}`, background: c.bg }}>
                  <span className="h-2 w-2 rounded-full" style={{ background: c.primary }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ MISSION / VISION ═══════════════ */}
      <section className="py-20" style={{ background: `${c.muted}33` }}>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2">
            <motion.div {...fadeUp}>
              <GlassCard className="p-8 group">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                  <Target className="h-7 w-7" />
                </div>
                <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Our Mission</h2>
                <p className="text-sm leading-relaxed" style={{ color: c.mutedFg }}>
                  To empower businesses and individuals with innovative, reliable, and high-quality digital solutions that drive growth, build trust, and create lasting impact in the modern digital landscape.
                </p>
              </GlassCard>
            </motion.div>
            <motion.div {...fadeUp}>
              <GlassCard className="p-8 group">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                  <Eye className="h-7 w-7" />
                </div>
                <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Our Vision</h2>
                <p className="text-sm leading-relaxed" style={{ color: c.mutedFg }}>
                  To become a globally recognized technology brand known for excellence, creativity, and customer-centric innovation — setting new standards in digital services and business solutions.
                </p>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ OUR VALUES ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHead badge="Principles" title="Our Values" subtitle="The core principles that guide every project and every relationship." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mx-auto max-w-6xl grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <motion.div key={v.title} variants={staggerChild}>
                <GlassCard className="p-6 group text-center">
                  <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                    {v.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{v.title}</h3>
                  <p className="text-sm" style={{ color: c.mutedFg }}>{v.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ WHY CHOOSE US ═══════════════ */}
      <section className="py-20" style={{ background: `${c.muted}33` }}>
        <div className="container mx-auto px-4">
          <SectionHead badge="Advantage" title="Why Choose Us" subtitle="What sets us apart from the rest." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mx-auto max-w-5xl grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => (
              <motion.div key={item.title} variants={staggerChild}>
                <GlassCard className="p-6 text-center group">
                  <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                    {item.icon}
                  </div>
                  <h3 className="text-base font-semibold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h3>
                  <p className="text-xs" style={{ color: c.mutedFg }}>{item.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ WHAT MAKES US DIFFERENT ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHead badge="Unique" title="What Makes Us Different" subtitle="A blend of creativity, technology, and unwavering commitment to your success." />
          <motion.div {...fadeUp} className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2 items-center">
            <div className="space-y-6">
              {[
                { icon: <Sparkles className="h-5 w-5" />, title: "Creative Excellence", desc: "Every project is a masterpiece crafted with attention to the finest details." },
                { icon: <TrendingUp className="h-5 w-5" />, title: "Result-Driven", desc: "Solutions designed to deliver measurable business outcomes." },
                { icon: <Handshake className="h-5 w-5" />, title: "Partnership Approach", desc: "We work with you, not just for you — as true partners in success." },
              ].map((d) => (
                <div key={d.title} className="flex gap-4 group">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                    {d.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{d.title}</h3>
                    <p className="text-sm" style={{ color: c.mutedFg }}>{d.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="relative rounded-2xl p-8 md:p-10 text-center overflow-hidden"
              style={{ border: `1px solid ${c.primary}33`, background: `linear-gradient(135deg, ${c.card}, ${c.primary}14, ${c.card})` }}
            >
              <motion.div className="absolute inset-0 opacity-20"
                animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
                style={{ backgroundImage: `radial-gradient(circle at 20% 50%, ${c.primary}4d 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(0 80% 60% / 0.2) 0%, transparent 50%)`, backgroundSize: "200% 200%" }}
              />
              <Sparkles className="mx-auto mb-4 h-8 w-8" style={{ color: c.primary }} />
              <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: c.fg }}>
                Innovation Meets <GradientText>Trust</GradientText>
              </h3>
              <p className="text-sm max-w-sm mx-auto" style={{ color: c.mutedFg }}>
                We don't just build products — we build confidence, credibility, and digital presence that lasts.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ OUR STRENGTHS ═══════════════ */}
      <section className="py-16" style={{ background: `linear-gradient(135deg, hsl(215 50% 5%), ${c.card})`, borderTop: `1px solid ${c.border}4d`, borderBottom: `1px solid ${c.border}4d` }}>
        <div className="container mx-auto px-4">
          <SectionHead badge="Strengths" title="Our Strengths" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedCounter value={100} suffix="%" label="Customer Focus" />
            <AnimatedCounter value={50} suffix="+" label="Creative Solutions" />
            <AnimatedCounter value={99} suffix="%" label="Service Quality" />
            <AnimatedCounter value={100} suffix="%" label="Business Trust" />
          </div>
        </div>
      </section>

      {/* ═══════════════ COMPANY HIGHLIGHTS ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHead badge="Highlights" title="Company Highlights" subtitle="Key pillars that define our approach and success." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mx-auto max-w-4xl flex flex-wrap justify-center gap-4">
            {highlights.map((h) => (
              <motion.div key={h.label} variants={staggerChild}>
                <GlassCard className="flex items-center gap-3 px-6 py-4 group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                    {h.icon}
                  </div>
                  <span className="text-sm font-medium" style={{ color: c.fg }}>{h.label}</span>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ COMPANY & WORKSHOP GALLERY ═══════════════ */}
      <section className="py-20" style={{ background: `${c.muted}33` }}>
        <div className="container mx-auto px-4">
          <SectionHead badge="Life at Sklassics" title="Our Company & Workshops" subtitle="A glimpse into our office, team culture, workshops, and events that shape SKLASSICS." />

          <motion.div {...fadeUp} className="flex flex-wrap justify-center gap-3 mb-10">
            {companyCategories.map((cat) => (
              <button key={cat} onClick={() => setCompanyFilter(cat)}
                className="rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                style={companyFilter === cat
                  ? { background: c.primary, color: c.primaryFg, border: `1px solid ${c.primary}`, boxShadow: `0 4px 12px ${c.primary}40` }
                  : { background: c.card, border: `1px solid ${c.border}`, color: c.mutedFg }
                }
              >
                {cat}
              </button>
            ))}
          </motion.div>

          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="mx-auto max-w-6xl grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCompanyImages.map((img, i) => (
              <motion.div key={img.title} variants={staggerChild} layout onClick={() => openLightbox(i, "company")}
                className="group relative cursor-pointer overflow-hidden rounded-2xl" style={{ border: `1px solid ${c.border}80`, background: c.card }}>
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={img.src} alt={img.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-4"
                  style={{ background: `linear-gradient(to top, ${c.bg}cc, ${c.bg}33, transparent)` }}>
                  <span className="about-section-badge text-[10px] mb-2 w-fit">{img.category}</span>
                  <h4 className="text-sm font-bold" style={{ fontFamily: "'Playfair Display', serif", color: c.fg }}>{img.title}</h4>
                </div>
                <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-100 scale-75"
                  style={{ background: `${c.card}cc`, border: `1px solid ${c.border}`, backdropFilter: "blur(8px)" }}>
                  <Eye className="h-4 w-4" style={{ color: c.primary }} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ PROJECT GALLERY ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHead badge="Gallery" title="Moments, Projects & Presence" subtitle="A visual showcase of our work, projects, and creative journey." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="mx-auto max-w-6xl grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {galleryImages.map((img, i) => (
              <motion.div key={i} variants={staggerChild} onClick={() => openLightbox(i, "project")}
                className="group relative cursor-pointer overflow-hidden rounded-xl aspect-[4/3]"
                style={{ border: `1px solid ${c.border}80`, background: c.card }}>
                <img src={img.src} alt={img.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: `${c.bg}99` }}>
                  <div className="text-center">
                    <Eye className="mx-auto mb-1 h-6 w-6" style={{ color: c.primary }} />
                    <span className="text-xs font-medium" style={{ color: c.fg }}>{img.title}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && lightboxIndex < activeLightboxImages.length && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: `${c.bg}e6`, backdropFilter: "blur(20px)" }}
            onClick={closeLightbox}>
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }} className="relative max-w-4xl w-full max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
              <img src={activeLightboxImages[lightboxIndex].src} alt={activeLightboxImages[lightboxIndex].title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-2xl" />
              <p className="text-center mt-3 text-sm font-medium" style={{ color: c.fg }}>{activeLightboxImages[lightboxIndex].title}</p>
              <button onClick={closeLightbox} className="absolute -top-4 -right-4 flex h-10 w-10 items-center justify-center rounded-full transition-colors"
                style={{ background: c.card, border: `1px solid ${c.border}`, color: c.fg }}>
                <X className="h-5 w-5" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full transition-colors"
                style={{ background: `${c.card}cc`, border: `1px solid ${c.border}`, color: c.fg, backdropFilter: "blur(8px)" }}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full transition-colors"
                style={{ background: `${c.card}cc`, border: `1px solid ${c.border}`, color: c.fg, backdropFilter: "blur(8px)" }}>
                <ChevronRight className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Divider />

      {/* ═══════════════ COMPANY PROFILE SHOWCASE ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHead badge="Showcase" title="Company Profile Showcase" />
          <motion.div {...fadeUp} className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                SKLASSICS TECHNOLOGIES <GradientText>PVT LTD</GradientText>
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: c.mutedFg }}>
                We are a dynamic technology company specializing in web development, digital design, wedding platforms, and comprehensive business solutions.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: c.mutedFg }}>
                From startups to established enterprises, we partner with businesses of all sizes to create digital experiences that leave a lasting impression.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Globe className="h-6 w-6" />, label: "Digital Presence" },
                { icon: <Rocket className="h-6 w-6" />, label: "Fast Delivery" },
                { icon: <BadgeCheck className="h-6 w-6" />, label: "Verified Quality" },
                { icon: <Clock className="h-6 w-6" />, label: "24/7 Support" },
              ].map((item) => (
                <GlassCard key={item.label} className="p-5 text-center group">
                  <div className="mb-3 mx-auto flex h-12 w-12 items-center justify-center rounded-xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                    {item.icon}
                  </div>
                  <span className="text-sm font-medium" style={{ color: c.fg }}>{item.label}</span>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ OUR APPROACH ═══════════════ */}
      <section className="py-20" style={{ background: `${c.muted}33` }}>
        <div className="container mx-auto px-4">
          <SectionHead badge="Process" title="Our Approach" subtitle="A proven 4-step process that ensures professionalism and innovation at every stage." />
          <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-4">
            {approachSteps.map((step, i) => (
              <motion.div key={step.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <GlassCard className="relative p-6 text-center">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
                    style={{ background: c.primary, color: c.primaryFg }}>
                    {i + 1}
                  </div>
                  <div className="mb-4 mt-2 flex justify-center" style={{ color: c.primary }}>{step.icon}</div>
                  <h3 className="mb-2 text-lg font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>{step.title}</h3>
                  <p className="text-sm" style={{ color: c.mutedFg }}>{step.desc}</p>
                  {i < approachSteps.length - 1 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 w-6 h-px" style={{ background: `${c.primary}4d` }} />
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ MEET OUR IDENTITY ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <SectionHead badge="Brand" title="Meet Our Identity" />
          <motion.div {...fadeUp} className="mx-auto max-w-2xl">
            <p className="leading-relaxed text-sm md:text-base" style={{ color: c.mutedFg }}>
              SKLASSICS TECHNOLOGIES PVT LTD is more than a company — it's a promise of quality, a beacon of innovation, and a partner you can trust. We bring a unique blend of professionalism and warmth to every project.
            </p>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ BRAND QUOTE ═══════════════ */}
      <section className="py-20" style={{ background: `${c.muted}33` }}>
        <div className="container mx-auto px-4">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <Quote className="mx-auto mb-4 h-10 w-10" style={{ color: `${c.primary}66` }} />
            <blockquote className="text-2xl md:text-3xl font-bold leading-snug italic" style={{ fontFamily: "'Playfair Display', serif", color: c.fg }}>
              "Technology is best when it brings people together — and that's exactly what we strive to do."
            </blockquote>
            <p className="mt-4 text-sm" style={{ color: c.mutedFg }}>— SKLASSICS TECHNOLOGIES PVT LTD</p>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ OUR PRESENCE ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHead badge="Location" title="Our Presence" />
          <motion.div {...fadeUp}>
            <GlassCard className="mx-auto max-w-md p-8 text-center">
              <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `${c.primary}1a`, color: c.primary }}>
                <MapPin className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Hyderabad, Telangana</h3>
              <p className="text-sm" style={{ color: c.mutedFg }}>Proudly based in the heart of India's technology hub, serving clients across the nation and beyond.</p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ BUSINESS PROFILE ═══════════════ */}
      <section className="py-20" style={{ background: `${c.muted}33` }}>
        <div className="container mx-auto px-4">
          <SectionHead badge="Overview" title="Business Profile" subtitle="A comprehensive overview of our company." />
          <motion.div {...fadeUp}>
            <GlassCard className="mx-auto max-w-3xl p-8 md:p-10">
              <div className="space-y-5">
                {[
                  { icon: <Building2 className="h-5 w-5" />, label: "Company", value: "SKLASSICS TECHNOLOGIES PVT LTD" },
                  { icon: <Mail className="h-5 w-5" />, label: "Email", value: "info@sklassics.com", href: "mailto:info@sklassics.com" },
                  { icon: <Phone className="h-5 w-5" />, label: "Phone", value: "6305490580", href: "tel:6305490580" },
                  { icon: <MapPin className="h-5 w-5" />, label: "Address", value: "H.no 1-3-20/1/34, Rajiv Enclave, Kapra, Yapral, ECIL, Hyderabad, Secunderabad, Telangana, India — 500062" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 group">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: c.mutedFg }}>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm font-medium transition-colors hover:opacity-80" style={{ color: c.fg }}>{item.value}</a>
                      ) : (
                        <p className="text-sm font-medium" style={{ color: c.fg }}>{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
                <div className="pt-4" style={{ borderTop: `1px solid ${c.border}80` }}>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: c.mutedFg }}>Business Summary</p>
                  <p className="text-sm leading-relaxed" style={{ color: c.mutedFg }}>
                    SKLASSICS TECHNOLOGIES PVT LTD is a professional technology and services company offering web development, digital design, wedding platforms, portfolio solutions, and comprehensive business services.
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ═══════════════ TRUSTED CONTACT INFO ═══════════════ */}
      <section className="py-16" style={{ background: `linear-gradient(135deg, hsl(215 50% 5%), ${c.card})` }}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {[
              { icon: <MapPin className="h-5 w-5" />, label: "Hyderabad, Telangana, India" },
              { icon: <Mail className="h-5 w-5" />, label: "info@sklassics.com", href: "mailto:info@sklassics.com" },
              { icon: <Phone className="h-5 w-5" />, label: "6305490580", href: "tel:6305490580" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors" style={{ background: `${c.primary}1a`, color: c.primary }}>
                  {item.icon}
                </div>
                {item.href ? (
                  <a href={item.href} className="text-sm transition-colors hover:opacity-80" style={{ color: c.mutedFg }}>{item.label}</a>
                ) : (
                  <span className="text-sm" style={{ color: c.mutedFg }}>{item.label}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="py-20" style={{ background: `linear-gradient(135deg, hsl(215 50% 5%), ${c.primary}14, ${c.card})` }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mx-auto mb-4 max-w-xl text-3xl font-bold md:text-4xl" style={{ fontFamily: "'Playfair Display', serif", color: c.fg }}>
              Ready to Build Something <GradientText>Amazing?</GradientText>
            </h2>
            <p className="mx-auto mb-8 max-w-lg" style={{ color: c.mutedFg }}>
              Let's connect and explore how we can bring your vision to life with innovation, quality, and trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="about-btn-premium">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/works" className="about-btn-outline">
                Explore Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </div>
  );
};

export default AboutUs;
