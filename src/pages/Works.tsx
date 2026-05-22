import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ChevronRight, Filter, ExternalLink, Eye,
  Layers, Code2, Rocket, Sparkles, Briefcase,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedCounter from "@/components/AnimatedCounter";
import { portfolioProjects, projectCategories, portfolioStats, type ProjectCategory } from "@/data/portfolioData";
import imgHostel from "@/assets/works/w1-hostel.jpg";
import imgHotel from "@/assets/works/w2-hotel.jpg";
import imgEcommerce from "@/assets/works/w7-ecommerce.jpg";
import imgRealestate from "@/assets/works/w9-realestate.jpg";

const Works = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const filtered = activeFilter === "All"
    ? portfolioProjects
    : portfolioProjects.filter((p) => p.category === activeFilter);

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
                <span className="text-foreground font-medium">Works</span>
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="section-badge mb-6 inline-block"
              >
                <Sparkles className="h-3 w-3" /> Our Portfolio
              </motion.span>
              <h1 className="mb-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  Websites & Apps We've{" "}
                </motion.span>
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="gradient-text">
                  Designed & Built
                </motion.span>
              </h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mb-4 max-w-xl text-lg text-muted-foreground">
                From hostels to fintech, AI platforms to ride-sharing — explore the diverse range of web solutions we've crafted for our clients.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mb-8 max-w-md text-sm font-medium text-primary/80 italic">
                "Turning visions into high-performance digital products"
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-premium">
                  Start a Project <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/web-designs" className="btn-outline-premium">
                  View Designs
                </Link>
              </motion.div>

              {/* Mini stats row */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex gap-8">
                {[{ val: "12+", lbl: "Projects" }, { val: "8+", lbl: "Industries" }, { val: "100%", lbl: "Client Satisfaction" }].map((s) => (
                  <div key={s.lbl}>
                    <div className="font-display text-2xl font-bold text-primary">{s.val}</div>
                    <div className="text-xs text-muted-foreground">{s.lbl}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Floating image collage */}
            <div className="relative hidden lg:block h-[520px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="absolute top-4 left-8 z-20"
              >
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-primary/30 shadow-[0_20px_60px_-12px_hsl(0_75%_45%/0.3)] w-[280px]">
                    <img src={imgHostel} alt="Hostel Booking" className="h-[180px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Hostel Booking</span>
                      <p className="text-xs text-muted-foreground mt-1">Full-stack platform</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 4 }}
                animate={{ opacity: 1, scale: 1, rotate: 4 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                className="absolute top-0 right-0 z-30"
              >
                <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-border/50 shadow-lg w-[220px]">
                    <img src={imgHotel} alt="Hotel Website" className="h-[140px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Hotel Website</span>
                      <p className="text-xs text-muted-foreground mt-1">Luxury booking site</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
                animate={{ opacity: 1, scale: 1, rotate: 2 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
                className="absolute bottom-12 left-0 z-10"
              >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-border/50 shadow-lg w-[200px]">
                    <img src={imgEcommerce} alt="E-Commerce" className="h-[130px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">E-Commerce</span>
                      <p className="text-xs text-muted-foreground mt-1">Shopping platform</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: -5 }}
                transition={{ delay: 1, type: "spring", stiffness: 100 }}
                className="absolute bottom-0 right-8 z-20"
              >
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-border/50 shadow-lg w-[190px]">
                    <img src={imgRealestate} alt="Real Estate" className="h-[120px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Real Estate</span>
                      <p className="text-xs text-muted-foreground mt-1">Property listings</p>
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
                      <Briefcase className="h-6 w-6 text-cyan-light mx-auto mb-1" />
                      <span className="text-[9px] font-bold text-muted-foreground">WORKS</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* Stats */}
      <section className="py-12 border-y border-border/30" style={{ background: "linear-gradient(135deg, hsl(215 50% 5%), hsl(215 45% 10%))" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {portfolioStats.map((stat) => (
              <AnimatedCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Header + Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <span className="section-badge mb-4 inline-block"><Layers className="h-3 w-3" /> Projects</span>
            <h2 className="section-title mb-4">Featured Works</h2>
            <p className="section-subtitle">Each project is crafted with attention to detail, performance, and user experience.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-10 flex flex-wrap items-center justify-center gap-2"
          >
            <Filter className="h-4 w-4 text-muted-foreground mr-1" />
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? "btn-premium !py-2 !px-5"
                    : "border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Project Cards */}
          <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-[0_12px_40px_-8px_hsl(0_75%_45%/0.2)]"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover"
                      animate={{
                        scale: hoveredProject === project.id ? 1.08 : 1,
                      }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

                    {/* Status badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                        project.status === "Live"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : project.status === "In Progress"
                          ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                          : "bg-primary/20 text-cyan-light border border-primary/30"
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          project.status === "Live" ? "bg-emerald-400 animate-pulse" : project.status === "In Progress" ? "bg-amber-400" : "bg-cyan-light"
                        }`} />
                        {project.status}
                      </span>
                    </div>

                    {/* Year */}
                    <div className="absolute top-4 right-4">
                      <span className="rounded-full bg-background/60 px-3 py-1 text-[10px] font-semibold text-foreground backdrop-blur-md border border-border/50">
                        {project.year}
                      </span>
                    </div>

                    {/* Hover overlay */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center gap-3 bg-background/70 backdrop-blur-sm"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.button
                        initial={{ y: 20 }}
                        animate={{ y: hoveredProject === project.id ? 0 : 20 }}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-primary/20 text-cyan-light backdrop-blur-sm transition-colors hover:bg-primary/40"
                      >
                        <Eye className="h-5 w-5" />
                      </motion.button>
                      <motion.button
                        initial={{ y: 20 }}
                        animate={{ y: hoveredProject === project.id ? 0 : 20 }}
                        transition={{ delay: 0.05 }}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-border/50 bg-card/50 text-foreground backdrop-blur-sm transition-colors hover:bg-card"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">
                      {project.category}
                    </div>
                    <h3 className="mb-1 font-display text-xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mb-3 text-sm text-muted-foreground/80">{project.subtitle}</p>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border/50 bg-muted/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors group-hover:border-primary/20 group-hover:text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 flex justify-center"
          >
            <a
              href="https://sklassicsworks.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-primary/40 bg-card px-8 py-6 text-center shadow-[0_12px_40px_-12px_hsl(0_75%_45%/0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_55px_-14px_hsl(0_75%_45%/0.45)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-cyan-dark/10 opacity-80" />
              <div className="relative z-10">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">
                  Want to see more?
                </p>
                <div className="flex items-center justify-center gap-2 font-display text-xl font-bold text-foreground md:text-2xl">
                  Explore More Websites
                  <ExternalLink className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Visit sklassicsworks.com to view more website designs and live examples.
                </p>
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Process Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <span className="section-badge mb-4 inline-block"><Rocket className="h-3 w-3" /> Process</span>
            <h2 className="section-title mb-4">How We Build</h2>
            <p className="section-subtitle">Our proven development process ensures quality delivery every time.</p>
          </motion.div>

          <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-4">
            {[
              { icon: <Sparkles className="h-6 w-6" />, title: "Discovery", desc: "Understanding your vision, audience, and business goals through detailed consultation." },
              { icon: <Layers className="h-6 w-6" />, title: "Design", desc: "Crafting stunning UI/UX with wireframes, prototypes, and pixel-perfect mockups." },
              { icon: <Code2 className="h-6 w-6" />, title: "Development", desc: "Building with modern tech stacks — React, TypeScript, Node.js, and more." },
              { icon: <Rocket className="h-6 w-6" />, title: "Launch", desc: "Deploying, testing, and optimizing for performance, SEO, and user experience." },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="glass-card relative p-6 text-center"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <div className="mb-4 mt-2 flex justify-center text-cyan-light">{step.icon}</div>
                <h3 className="mb-2 font-display text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, hsl(215 50% 5%), hsl(0 75% 45% / 0.08), hsl(215 45% 10%))" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mx-auto mb-4 max-w-xl font-display text-3xl font-bold text-foreground md:text-4xl">
              Have a Project in Mind?
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-muted-foreground">
              Let's bring your idea to life with a stunning, high-performance website or web application.
            </p>
            <Link to="/contact" className="btn-premium">
              Start a Project <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
      <WhatsAppButton />
    </div>
  );
};

export default Works;
