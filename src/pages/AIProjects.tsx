import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, Sparkles, Filter, ArrowRight, Search,
  Brain, Zap, TrendingDown, BarChart3, Clock, Rocket,
  MousePointer2,
} from "lucide-react";
import imgDeeplearning from "@/assets/ai/ai-deeplearning.jpg";
import imgAgentic from "@/assets/ai/ai-agentic.jpg";
import imgGenai from "@/assets/ai/ai-genai.jpg";
import imgVision from "@/assets/ai/ai-vision.jpg";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeader from "@/components/SectionHeader";
import {
  aiCategories, aiDomains, aiProjects, advancedAIProjects, aiStats,
  industries, techStack, futureInnovations,
  type AICategory,
} from "@/data/aiProjectsData";

const AIProjects = () => {
  const [activeFilter, setActiveFilter] = useState<AICategory>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = activeFilter === "All" ? aiProjects : aiProjects.filter((p) => p.category === activeFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    return list;
  }, [activeFilter, search]);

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
                <span className="text-foreground font-medium">AI Projects</span>
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="section-badge mb-6 inline-block"
              >
                <Brain className="h-3 w-3" /> AI &amp; Data Science
              </motion.span>
              <h1 className="mb-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  AI &amp; Data Science{" "}
                </motion.span>
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="gradient-text">
                  Projects
                </motion.span>
              </h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mb-4 max-w-xl text-lg text-muted-foreground">
                Transforming ideas into intelligent solutions — from predictive analytics to autonomous agents.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mb-8 max-w-md text-sm font-medium text-primary/80 italic">
                "Real-world AI solutions for modern businesses"
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-premium">
                  Start Your AI Project <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/works" className="btn-outline-premium">
                  View All Works
                </Link>
              </motion.div>

              {/* Mini stats row */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex gap-8">
                {[{ val: "50+", lbl: "AI Projects" }, { val: "30+", lbl: "Models Deployed" }, { val: "40+", lbl: "Clients Served" }].map((s) => (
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
                    <img src={imgDeeplearning} alt="Deep Learning" className="h-[180px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Deep Learning</span>
                      <p className="text-xs text-muted-foreground mt-1">Neural networks & AI</p>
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
                    <img src={imgGenai} alt="Generative AI" className="h-[140px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Generative AI</span>
                      <p className="text-xs text-muted-foreground mt-1">LLM-powered tools</p>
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
                    <img src={imgVision} alt="Computer Vision" className="h-[130px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Computer Vision</span>
                      <p className="text-xs text-muted-foreground mt-1">Image analysis</p>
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
                <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-primary/20 shadow-lg w-[240px]">
                    <img src={imgAgentic} alt="Agentic AI" className="h-[150px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Agentic AI</span>
                      <p className="text-xs text-muted-foreground mt-1">Autonomous agents</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Decorative rings */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full border border-primary/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full border border-border/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Scroll to explore</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <MousePointer2 className="h-4 w-4 text-primary" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border/30" style={{ background: "linear-gradient(135deg, hsl(215 50% 5%), hsl(215 45% 10%))" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {aiStats.map((s) => (
              <AnimatedCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Innovation Lab"
            title="Our AI Innovation Lab"
            subtitle="SKLASSICS TECHNOLOGIES builds intelligent AI systems that drive real business value — from Machine Learning and Deep Learning to NLP, Computer Vision, Generative AI, and Agentic AI."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-muted-foreground leading-relaxed">
              We combine cutting-edge research with practical engineering to deliver production-ready AI solutions.
              Our team works across the full AI spectrum — from data pipelines and model training to deployment and monitoring.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* AI Domains */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Expertise" title="AI Domains" subtitle="Deep expertise across the most impactful areas of artificial intelligence." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {aiDomains.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <d.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold">{d.title}</h3>
                <p className="text-sm text-muted-foreground">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Featured AI Projects */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Portfolio" title="Featured AI Projects" subtitle="Explore our growing portfolio of AI and Data Science solutions." />

          {/* Search */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mx-auto mb-6 max-w-md">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-premium w-full pl-11"
              />
            </div>
          </motion.div>

          {/* Filters */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-10 flex flex-wrap items-center justify-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground mr-1" />
            {aiCategories.map((cat) => (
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

          {/* Cards */}
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-[0_12px_40px_-8px_hsl(0_75%_45%/0.2)]"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-600 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block rounded-full bg-primary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur-md border border-primary/30">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{project.title}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-md border border-border/50 bg-muted/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors group-hover:border-primary/20 group-hover:text-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link to="/contact" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                      Request Details <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="mt-12 text-center text-muted-foreground">No projects match your search.</p>
          )}
        </div>
      </section>

      <div className="section-divider" />

      {/* Advanced AI Solutions */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Trending"
            title="Advanced AI Solutions"
            subtitle="Cutting-edge AI projects trending in the market — from AR face filters to autonomous agents."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advancedAIProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-[0_12px_40px_-8px_hsl(0_75%_45%/0.2)]"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-600 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block rounded-full bg-primary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur-md border border-primary/30">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{project.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-border/50 bg-muted/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors group-hover:border-primary/20 group-hover:text-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link to="/contact" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                    Request Details <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Industries" title="Industries We Serve" subtitle="AI solutions tailored for diverse industry verticals." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card flex items-start gap-4 p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <ind.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="mb-1 font-display text-lg font-semibold">{ind.title}</h3>
                  <p className="text-sm text-muted-foreground">{ind.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Business Impact */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Impact" title="Business Impact" subtitle="How AI transforms operations and drives growth." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <Zap className="h-6 w-6" />, title: "Automation", desc: "Eliminate repetitive tasks with intelligent automation." },
              { icon: <TrendingDown className="h-6 w-6" />, title: "Cost Reduction", desc: "Lower operational costs through AI-driven efficiency." },
              { icon: <Clock className="h-6 w-6" />, title: "Faster Decisions", desc: "Real-time analytics for rapid, data-driven decisions." },
              { icon: <BarChart3 className="h-6 w-6" />, title: "Smart Analytics", desc: "Unlock hidden patterns and actionable business insights." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">{item.icon}</div>
                <h3 className="mb-2 font-display text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Technology Stack */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Tech" title="Technology Stack" subtitle="Industry-leading tools and frameworks powering our AI solutions." />
          <div className="flex flex-wrap items-center justify-center gap-4">
            {techStack.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ scale: 1.1, y: -4 }}
                className="rounded-xl border border-border/50 bg-card px-6 py-3 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/40"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Future Innovations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Future" title="Future AI Innovations" subtitle="What's next on our AI roadmap." />
          <div className="mx-auto max-w-4xl grid gap-6 md:grid-cols-2">
            {futureInnovations.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card flex items-start gap-4 p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Rocket className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="mb-1 font-display text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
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
              Build Your <span className="gradient-text">AI Solution</span>
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-muted-foreground">
              Ready to harness the power of AI? Let's build intelligent systems that transform your business.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className="btn-premium">
                Get In Touch <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/works" className="btn-outline-premium">
                Explore Our Work <ArrowRight className="h-4 w-4" />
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

export default AIProjects;
