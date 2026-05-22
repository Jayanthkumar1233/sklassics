import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ChevronRight, ArrowRight, Globe, Sparkles, Code, Palette, Monitor } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WebsiteCard from "@/components/WebsiteCard";
import SectionHeader from "@/components/SectionHeader";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import { webDesignSamples, webDesignCategories } from "@/data/webDesignData";
import imgRestaurant from "@/assets/cards/d1-restaurant.jpg";
import imgSaas from "@/assets/cards/d2-saas.jpg";
import imgHealthcare from "@/assets/cards/d3-healthcare.jpg";
import imgTravel from "@/assets/cards/d6-travel.jpg";

const WebDesigns = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return webDesignSamples.filter((s) => {
      const matchFilter = activeFilter === "All" || s.category === activeFilter.toLowerCase();
      const matchSearch = !searchQuery || s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-28 pb-20">
        {/* Background effects */}
        <div className="floating-shape top-10 right-10 h-72 w-72 bg-primary/15" style={{ animation: "float 8s ease-in-out infinite" }} />
        <div className="floating-shape -bottom-20 -left-20 h-64 w-64 bg-cyan-dark/10" style={{ animation: "pulse-glow 6s ease-in-out infinite" }} />
        <div className="floating-shape top-1/2 left-1/4 h-48 w-48 bg-primary/8" style={{ animation: "float 10s ease-in-out infinite 2s" }} />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        {/* Animated particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-primary/40"
              style={{ left: `${10 + (i * 6) % 80}%`, top: `${15 + (i * 7) % 70}%` }}
              animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: Text content */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground font-medium">Website Designs</span>
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="section-badge mb-6 inline-block"
              >
                <Globe className="h-3 w-3" /> Web Designs
              </motion.span>
              <h1 className="mb-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  Professional{" "}
                </motion.span>
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="gradient-text">
                  Website Designs
                </motion.span>
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                  {" "}for Every Industry
                </motion.span>
              </h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mb-4 max-w-xl text-lg text-muted-foreground">
                From restaurants to SaaS, healthcare to travel — explore premium website designs crafted for businesses of all kinds.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mb-8 max-w-md text-sm font-medium text-primary/80 italic">
                "Pixel-perfect designs that convert visitors into customers"
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-premium">
                  Get Custom Design <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/works" className="btn-outline-premium">
                  View All Works
                </Link>
              </motion.div>

              {/* Mini stats row */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex gap-8">
                {[{ val: "20+", lbl: "Designs" }, { val: "6+", lbl: "Industries" }, { val: "100%", lbl: "Responsive" }].map((s) => (
                  <div key={s.lbl}>
                    <div className="font-display text-2xl font-bold text-primary">{s.val}</div>
                    <div className="text-xs text-muted-foreground">{s.lbl}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Floating image collage */}
            <div className="relative hidden lg:block h-[520px]">
              {/* Main large image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="absolute top-4 left-8 z-20"
              >
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-primary/30 shadow-[0_20px_60px_-12px_hsl(0_75%_45%/0.3)] w-[280px]">
                    <img src={imgRestaurant} alt="Restaurant Website" className="h-[180px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Restaurant</span>
                      <p className="text-xs text-muted-foreground mt-1">Luxury dining website</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Top right image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 4 }}
                animate={{ opacity: 1, scale: 1, rotate: 4 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                className="absolute top-0 right-0 z-30"
              >
                <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-border/50 shadow-lg w-[220px]">
                    <img src={imgSaas} alt="SaaS Website" className="h-[140px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">SaaS</span>
                      <p className="text-xs text-muted-foreground mt-1">Modern SaaS platform</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Bottom left image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
                animate={{ opacity: 1, scale: 1, rotate: 2 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
                className="absolute bottom-12 left-0 z-10"
              >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-border/50 shadow-lg w-[200px]">
                    <img src={imgHealthcare} alt="Healthcare Website" className="h-[130px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Healthcare</span>
                      <p className="text-xs text-muted-foreground mt-1">Medical platform</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Bottom right image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: -5 }}
                transition={{ delay: 1, type: "spring", stiffness: 100 }}
                className="absolute bottom-0 right-8 z-20"
              >
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-border/50 shadow-lg w-[190px]">
                    <img src={imgTravel} alt="Travel Website" className="h-[120px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Travel</span>
                      <p className="text-xs text-muted-foreground mt-1">Booking platform</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: "spring" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40"
              >
                <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 6, repeat: Infinity }}>
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/40 bg-card/90 backdrop-blur-sm shadow-lg">
                    <div className="text-center">
                      <Palette className="h-6 w-6 text-cyan-light mx-auto mb-1" />
                      <span className="text-[9px] font-bold text-muted-foreground">PREMIUM</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Samples */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Samples" title="Website Design Samples" subtitle="Click any card to explore the design. These are sample showcases you can customize." />

          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {webDesignCategories.map((f) => (
                <button key={f} onClick={() => setActiveFilter(f)} className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${activeFilter === f ? "btn-premium !py-2 !px-5" : "border border-border bg-background text-muted-foreground hover:border-primary/40"}`}>
                  {f}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="Search designs..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="input-premium pl-10" />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s, i) => (
              <WebsiteCard key={s.id} name={s.name} description={s.description} category={s.category} url={s.url} badge={s.badge} image={s.image} index={i} />
            ))}
          </div>
          {filtered.length === 0 && <p className="mt-8 text-center text-muted-foreground">No designs found.</p>}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, hsl(215 50% 5%), hsl(0 75% 45% / 0.08), hsl(215 45% 10%))" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mx-auto mb-4 max-w-xl font-display text-3xl font-bold text-foreground md:text-4xl">Need a Custom Business Website?</h2>
            <p className="mx-auto mb-8 max-w-lg text-muted-foreground">Let us design and build a high-converting website tailored to your industry and audience.</p>
            <Link to="/contact" className="btn-premium">Get Started <ArrowRight className="h-4 w-4" /></Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </div>
  );
};

export default WebDesigns;
