import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { weddingDesigns } from "@/data/weddingDesignsData";
import {
  Search, ArrowRight, Star, ChevronRight, Heart, Users, Crown,
  ShieldCheck, Zap, Award, LayoutGrid, GitCompareArrows, ExternalLink,
  PartyPopper, Sparkles, Church, Moon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import WebsiteCard from "@/components/WebsiteCard";
import SectionHeader from "@/components/SectionHeader";
import AnimatedCounter from "@/components/AnimatedCounter";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  weddingWebsites,
  features,
  processSteps,
  testimonials,
  stats,
} from "@/data/weddingData";

const iconMap: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="h-6 w-6" />,
  Search: <Search className="h-6 w-6" />,
  Heart: <Heart className="h-6 w-6" />,
  Award: <Award className="h-6 w-6" />,
  Zap: <Zap className="h-6 w-6" />,
  Users: <Users className="h-6 w-6" />,
  LayoutGrid: <LayoutGrid className="h-6 w-6" />,
  GitCompareArrows: <GitCompareArrows className="h-6 w-6" />,
  ExternalLink: <ExternalLink className="h-6 w-6" />,
  PartyPopper: <PartyPopper className="h-6 w-6" />,
};

const categoryFilters = ["All", "Hindu", "Muslim", "Christian"] as const;

const Index = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSites = useMemo(() => {
    return weddingWebsites.filter((site) => {
      const matchesFilter =
        activeFilter === "All" || site.category === activeFilter.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        site.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ===== HERO ===== */}
      <HeroSection />

      {/* ===== CUSTOMIZE YOUR DESIGN ===== */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Designs"
            title="Customize Your Design"
            subtitle="Pick a premium wedding website template and make it yours — personalized to reflect your love story."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {weddingDesigns.map((design, i) => (
              <motion.a
                key={design.id}
                href={design.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group glass-card overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={design.image}
                    alt={design.name}
                    loading="lazy"
                    width={800}
                    height={512}
                    className="w-full h-52 object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  {design.badge && (
                    <span className="absolute top-3 right-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg">
                      {design.badge}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold mb-1 group-hover:text-primary transition-colors">{design.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{design.description}</p>
                  <div className="mt-3 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    View Live <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== STATS RIBBON ===== */}
      <section className="border-y border-border/50 bg-muted/50">
        <div className="container mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <AnimatedCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </section>

      {/* ===== WHAT YOU CAN EXPLORE ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Explore"
            title="What You Can Explore"
            subtitle="Everything you need to plan your dream wedding, organized for easy discovery."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <LayoutGrid className="h-6 w-6" />, title: "Platforms", desc: "Browse curated wedding platforms by faith and service type" },
              { icon: <Sparkles className="h-6 w-6" />, title: "Services", desc: "Discover venue, décor, photography, and more wedding services" },
              { icon: <Users className="h-6 w-6" />, title: "Consultation", desc: "Get expert guidance tailored to your cultural traditions" },
              { icon: <ShieldCheck className="h-6 w-6" />, title: "Support", desc: "Responsive customer support to help you every step of the way" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card flex flex-col items-center p-6 text-center"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">{item.icon}</div>
                <h3 className="mb-2 font-display text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== WHO THIS IS FOR ===== */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="For You"
            title="Who This Platform Is For"
            subtitle="Whether you're a bride, groom, family member, or wedding planner — we've got you covered."
          />
          <div className="flex flex-wrap justify-center gap-4">
            {["Brides", "Grooms", "Families", "Wedding Planners", "Event Coordinators"].map((role, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
              >
                {role}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MULTI-FAITH BANNER ===== */}
      <section className="py-16" style={{ background: "linear-gradient(135deg, hsl(215 50% 5%), hsl(215 45% 10%))" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">Multi-faith wedding support made simple</h2>
            <p className="mt-3 text-muted-foreground">We respectfully serve Hindu, Muslim, Christian, interfaith, and all wedding traditions with curated resources and services.</p>
          </motion.div>
        </div>
      </section>

      {/* ===== COMMUNITY WEDDING PLATFORMS ===== */}
      <section id="wedding-sites" className="scroll-mt-20 py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Discover"
            title="Community Wedding Platforms"
            subtitle="Respectfully presenting curated wedding platforms across Hindu, Muslim, and Christian communities."
          />

          {/* Category Intro */}
          <div className="mb-12 grid gap-6 md:grid-cols-3">
            {[
              { title: "Hindu Weddings", desc: "Discover platforms celebrating rich traditions, vibrant ceremonies, and cultural heritage.", icon: <Sparkles className="h-8 w-8" />, color: "text-primary" },
              { title: "Muslim Weddings", desc: "Explore platforms honoring elegant nikah traditions and faith-based matchmaking.", icon: <Moon className="h-8 w-8" />, color: "text-primary" },
              { title: "Christian Weddings", desc: "Find platforms for beautiful church ceremonies, receptions, and celebration planning.", icon: <Church className="h-8 w-8" />, color: "text-primary" },
            ].map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className={`mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 ${cat.color}`}>{cat.icon}</div>
                <h3 className="font-display text-xl font-semibold">{cat.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{cat.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Filters & Search */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {categoryFilters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    activeFilter === f
                      ? "btn-premium !py-2 !px-5"
                      : "border border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search platforms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-premium pl-10"
                aria-label="Search wedding platforms"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSites.map((site, i) => (
              <WebsiteCard key={site.id} {...site} index={i} />
            ))}
          </div>
          {filteredSites.length === 0 && (
            <p className="mt-8 text-center text-muted-foreground">No platforms found. Try a different search or filter.</p>
          )}
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== SERVICES AVAILABLE ===== */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Services"
            title="Services Available Through These Platforms"
            subtitle="From matchmaking to venue discovery — these wedding platforms offer a comprehensive range of services."
          />
          <div className="flex flex-wrap justify-center gap-3">
            {["Matchmaking", "Venue Discovery", "Vendors", "Invitations", "Décor", "Planning Tools", "Consultation", "Photography", "Catering"].map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Benefits"
            title="Why Choose Our Wedding Discovery Platform"
            subtitle="We make finding the right wedding resources effortless and trustworthy."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  {iconMap[f.icon]}
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== PROCESS ===== */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Process"
            title="Our Process"
            subtitle="From discovery to celebration — here's how we help you plan your dream wedding."
          />
          <div className="relative mx-auto max-w-4xl">
            {/* Line */}
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border md:block" />
            <div className="grid gap-8 md:grid-cols-2">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className={`glass-card relative p-6 ${i % 2 === 0 ? "md:text-right" : ""}`}
                >
                  <div className={`mb-3 flex items-center gap-3 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                      {step.step}
                    </div>
                    <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== WORKS PREVIEW ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <SectionHeader
            badge="Services"
            title="Other Wedding-Related Works"
            subtitle="Beyond platform discovery, we offer a range of creative wedding services."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
            {["Venue Support", "Invitation Design", "Décor Planning", "Photography Support", "Event Planning", "Honeymoon Guidance"].map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-6"
              >
                <h3 className="font-display text-lg font-semibold mb-1">{s}</h3>
                <p className="text-sm text-muted-foreground">Premium wedding assistance tailored to your needs.</p>
              </motion.div>
            ))}
          </div>
          <Link to="/works" className="btn-premium inline-flex">
            View All Works <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Reviews"
            title="What Couples Are Saying"
            subtitle="Real experiences from couples who found their perfect wedding resources through our platform."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4 text-sm italic text-muted-foreground leading-relaxed">"{t.feedback}"</p>
                <div>
                  <p className="font-display text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMPARISON BENEFITS ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Why"
            title="Benefits of Using Wedding Websites"
            subtitle="Wedding platforms simplify your planning journey and connect you with verified services."
          />
          <div className="mx-auto max-w-3xl grid gap-4">
            {[
              "Access thousands of verified vendors and venues in one place",
              "Compare services, prices, and reviews side by side",
              "Save time with organised planning tools and checklists",
              "Connect with community-specific resources for your traditions",
              "Get expert guidance from professionals who understand your needs",
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 rounded-lg border border-border bg-background p-4"
              >
                <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm text-foreground">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ===== CTA ===== */}
      <section className="py-24" style={{ background: "linear-gradient(135deg, hsl(215 50% 5%), hsl(215 45% 10%))" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="section-badge mb-6 inline-block">Connect</span>
            <h2 className="mx-auto mb-4 max-w-2xl font-display text-3xl font-bold text-foreground md:text-5xl">
              Start Your Dream Wedding Journey Today
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
              Whether you're exploring platforms or need personalised wedding assistance, we're here to help every step of the way.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/contact" className="btn-premium">
                Get in Touch <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#wedding-sites" className="btn-outline-premium">
                Explore Platforms
              </a>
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

export default Index;
