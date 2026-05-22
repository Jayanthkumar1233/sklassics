import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  User,
  Globe,
  ArrowRight,
  Sparkles,
  Briefcase,
  Brain,
  GraduationCap,
  Presentation,
  BookOpen,
  ExternalLink,
  Car,
  CircleHelp,
  BadgeIndianRupee,
  Bot,
} from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";

import catWedding from "@/assets/categories/cat-wedding.jpg";
import catProfile from "@/assets/categories/cat-profile.jpg";
import catWebDesign from "@/assets/categories/cat-webdesign.jpg";
import catWorks from "@/assets/categories/cat-works.jpg";
import catAI from "@/assets/categories/cat-ai.jpg";

const categories = [
  {
    id: "easyfindride",
    title: "EasyFindRide",
    subtitle: "Smart ride booking platform",
    description:
      "Book rides easily with a simple, user-friendly platform designed for smooth travel, quick access, and convenient mobility.",
    icon: <Car className="h-8 w-8" />,
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80",
    link: "https://easyfindride.com/",
    count: "Ride Booking",
    color: "from-red-500/20 to-cyan-dark/20",
    borderColor: "hover:border-red-500/50",
    external: true,
  },
  {
    id: "sklassicsquiz",
    title: "Sklassics Quiz",
    subtitle: "Online quiz and learning platform",
    description:
      "Practice, test your knowledge, and improve your skills with interactive quizzes built for students and learners.",
    icon: <CircleHelp className="h-8 w-8" />,
    image:
      "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=900&q=80",
    link: "https://sklassicsquiz.com/",
    count: "Quiz Platform",
    color: "from-purple-500/20 to-cyan-dark/20",
    borderColor: "hover:border-purple-500/50",
    external: true,
  },
  {
    id: "ai-projects",
    title: "AI Projects",
    subtitle: "Artificial intelligence & ML solutions",
    description:
      "Chatbots, face recognition, voice assistants, deep learning, NLP, computer vision — cutting-edge AI/ML projects and demos.",
    icon: <Brain className="h-8 w-8" />,
    image: catAI,
    link: "/ai-projects",
    count: "30+ Projects",
    color: "from-violet-500/20 to-cyan-dark/20",
    borderColor: "hover:border-violet-500/50",
  },
  {
    id: "works",
    title: "Our Works",
    subtitle: "Real-world projects & applications",
    description:
      "Hostel booking, e-commerce, food delivery, real estate, fitness apps — full-stack projects we've built and delivered.",
    icon: <Briefcase className="h-8 w-8" />,
    image: catWorks,
    link: "/works",
    count: "12+ Projects",
    color: "from-amber-500/20 to-cyan-dark/20",
    borderColor: "hover:border-amber-500/50",
  },
  {
    id: "webdesign",
    title: "Website Designs",
    subtitle: "Business & industry-specific websites",
    description:
      "Restaurant, SaaS, healthcare, law firm, gym, travel — premium website designs crafted for every industry.",
    icon: <Globe className="h-8 w-8" />,
    image: catWebDesign,
    link: "/web-designs",
    count: "6+ Designs",
    color: "from-emerald-500/20 to-cyan-dark/20",
    borderColor: "hover:border-emerald-500/50",
  },
  {
    id: "tutor",
    title: "Tutor",
    subtitle: "Online tutoring platform",
    description:
      "Learn with guided support, tutor-led sessions, and structured educational resources through the Sklassics Tutor platform.",
    icon: <GraduationCap className="h-8 w-8" />,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    link: "https://sklassicstutor.com/",
    count: "Learning",
    color: "from-sky-500/20 to-cyan-dark/20",
    borderColor: "hover:border-sky-500/50",
    external: true,
  },
  {
    id: "workshops",
    title: "Workshops",
    subtitle: "Practical learning sessions",
    description:
      "Hands-on workshops for students and professionals to learn practical skills, modern tools, and real-world technologies.",
    icon: <Presentation className="h-8 w-8" />,
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
    link: "https://sklassicsworkshop.cloud/",
    count: "Workshops",
    color: "from-orange-500/20 to-cyan-dark/20",
    borderColor: "hover:border-orange-500/50",
    external: true,
  },
  {
    id: "lms",
    title: "LMS",
    subtitle: "Student learning advanced technologies",
    description:
      "A student learning platform for advanced technologies, structured courses, skill development, and career-focused learning.",
    icon: <BookOpen className="h-8 w-8" />,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    link: "https://sklassics.cloud/",
    count: "Courses",
    color: "from-indigo-500/20 to-cyan-dark/20",
    borderColor: "hover:border-indigo-500/50",
    external: true,
  },
  {
    id: "ai-interview",
    title: "AI Interview",
    subtitle: "AI-powered interview platform",
    description:
      "Practice interviews, generate smart questions, and improve candidate readiness with an AI-powered interview experience.",
    icon: <Bot className="h-8 w-8" />,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    link: "https://sklassics-ai.com/",
    count: "AI Interview",
    color: "from-fuchsia-500/20 to-cyan-dark/20",
    borderColor: "hover:border-fuchsia-500/50",
    external: true,
  },
  {
    id: "wedding",
    title: "Wedding Websites",
    subtitle: "Multi-faith wedding platform discovery",
    description:
      "Explore curated wedding platforms for Hindu, Muslim, and Christian ceremonies — venue support, vendor connections, and planning tools.",
    icon: <Heart className="h-8 w-8" />,
    image: catWedding,
    link: "/wedding",
    count: "18+ Platforms",
    color: "from-primary/20 to-cyan-dark/20",
    borderColor: "hover:border-primary/50",
  },
  {
    id: "profile",
    title: "Profile & Portfolio",
    subtitle: "Stunning personal & professional profiles",
    description:
      "Developer portfolios, designer showcases, photographer galleries, freelancer resumes — beautifully crafted profile websites.",
    icon: <User className="h-8 w-8" />,
    image: catProfile,
    link: "/profiles",
    count: "6+ Designs",
    color: "from-blue-500/20 to-cyan-dark/20",
    borderColor: "hover:border-blue-500/50",
  },
  {
    id: "car-rental",
    title: "Car Rental",
    subtitle: "Reliable car rental service",
    description:
      "Find rental cars for local travel, outstation trips, business travel, and comfortable journeys through Hanuman Cars.",
    icon: <Car className="h-8 w-8" />,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    link: "https://hanumancars.com/",
    count: "Car Rental",
    color: "from-lime-500/20 to-cyan-dark/20",
    borderColor: "hover:border-lime-500/50",
    external: true,
  },
  {
    id: "easyfindloan",
    title: "EasyFindLoan",
    subtitle: "Simple loan discovery platform",
    description:
      "Explore loan options with a simple platform designed to help users find suitable financial solutions quickly and easily.",
    icon: <BadgeIndianRupee className="h-8 w-8" />,
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    link: "https://easyfindloan.com/",
    count: "Loan Platform",
    color: "from-teal-500/20 to-cyan-dark/20",
    borderColor: "hover:border-teal-500/50",
    external: true,
  },
];

const Landing = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div
          className="floating-shape top-20 right-20 h-80 w-80 bg-primary/10"
          style={{ animation: "float 8s ease-in-out infinite" }}
        />
        <div
          className="floating-shape -bottom-20 -left-20 h-60 w-60 bg-cyan-dark/10"
          style={{ animation: "pulse-glow 6s ease-in-out infinite 1s" }}
        />
        <div
          className="floating-shape top-1/2 left-1/3 h-40 w-40 bg-primary/5"
          style={{ animation: "float 10s ease-in-out infinite 2s" }}
        />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="section-badge mb-6 inline-flex items-center gap-2"
            >
              <Sparkles className="h-3 w-3" /> Welcome to Sklassics
            </motion.span>

            <h1 className="mx-auto mb-5 max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
              What Are You{" "}
              <span className="gradient-text">Looking For?</span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
              We design stunning websites for every need. Choose your category
              below to explore our sample designs and find your perfect match.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="pb-20 -mt-4">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {categories.map((cat, i) => {
              const cardContent = (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  onMouseEnter={() => setHoveredId(cat.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 ${cat.borderColor} hover:shadow-[0_20px_60px_-15px_hsl(0_75%_45%/0.2)]`}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <motion.img
                      src={cat.image}
                      alt={cat.title}
                      className="h-full w-full object-cover"
                      animate={{ scale: hoveredId === cat.id ? 1.1 : 1 }}
                      transition={{ duration: 0.7 }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />

                    {/* Count badge */}
                    <span className="absolute top-4 right-4 rounded-full border border-border/40 bg-background/60 px-3 py-1 text-[11px] font-bold text-foreground backdrop-blur-md">
                      {cat.count}
                    </span>

                    {/* External badge */}
                    {cat.external && (
                      <span className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-full border border-border/40 bg-background/60 text-foreground backdrop-blur-md">
                        <ExternalLink className="h-4 w-4" />
                      </span>
                    )}

                    {/* Icon */}
                    <motion.div
                      className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-xl border border-primary/30 bg-card/80 text-cyan-light backdrop-blur-md"
                      animate={{ y: hoveredId === cat.id ? -4 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {cat.icon}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="mb-1 font-display text-2xl font-bold text-foreground group-hover:text-cyan-light transition-colors">
                      {cat.title}
                    </h2>

                    <p className="mb-2 text-sm font-medium text-primary">
                      {cat.subtitle}
                    </p>

                    <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                      {cat.description}
                    </p>

                    {/* CTA */}
                    <div className="mt-auto flex items-center justify-between">
                      <motion.span
                        className="flex items-center gap-2 text-sm font-semibold text-primary"
                        animate={{ x: hoveredId === cat.id ? 4 : 0 }}
                      >
                        {cat.external ? "Visit Platform" : "Explore Designs"}
                        <ArrowRight className="h-4 w-4" />
                      </motion.span>

                      <motion.div
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-muted-foreground group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-cyan-light transition-colors"
                        animate={{
                          scale: hoveredId === cat.id ? 1.1 : 1,
                          rotate: hoveredId === cat.id ? -45 : 0,
                        }}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );

              return cat.external ? (
                <a
                  key={cat.id}
                  href={cat.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  {cardContent}
                </a>
              ) : (
                <Link key={cat.id} to={cat.link} className="block h-full">
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-badge mb-4 inline-block">
              ✦ Why Sklassics
            </span>

            <h2 className="section-title mb-4">
              Premium Designs, Every Category
            </h2>

            <p className="section-subtitle mb-12">
              We craft pixel-perfect, high-performance websites tailored to your
              industry and audience.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Custom Designs",
                desc: "Every project is uniquely crafted — no templates, no shortcuts.",
              },
              {
                title: "Mobile First",
                desc: "Responsive designs that look stunning on every screen size.",
              },
              {
                title: "Fast & Optimized",
                desc: "Built for speed with modern tech stacks and best practices.",
              },
              {
                title: "Ongoing Support",
                desc: "We provide continuous support and updates after launch.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary font-display text-xl font-bold">
                  {i + 1}
                </div>

                <h3 className="mb-2 font-display text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20"
        style={{
          background:
            "linear-gradient(135deg, hsl(215 50% 5%), hsl(0 75% 45% / 0.08), hsl(215 45% 10%))",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mx-auto mb-4 max-w-xl font-display text-3xl font-bold text-foreground md:text-4xl">
              Can't Find What You Need?
            </h2>

            <p className="mx-auto mb-8 max-w-lg text-muted-foreground">
              We build custom websites for any industry. Get in touch and let's
              discuss your project.
            </p>

            <Link to="/contact" className="btn-premium">
              Contact Us <ArrowRight className="h-4 w-4" />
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

export default Landing;
