import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, User, Code2, Camera, Palette, Briefcase, Pen, ChevronRight, CheckCircle } from "lucide-react";

import p1 from "@/assets/cards/p1-devportfolio.jpg";
import p2 from "@/assets/cards/p2-designerfolio.jpg";
import p3 from "@/assets/cards/p3-photofolio.jpg";
import p4 from "@/assets/cards/p4-freelancer.jpg";
import p5 from "@/assets/cards/p5-agency.jpg";
import p6 from "@/assets/cards/p6-artist.jpg";

const rotatingWords = ["Developer", "Designer", "Photographer", "Freelancer", "Artist"];

const profileIcons = [Code2, Palette, Camera, Briefcase, Pen];

const floatingImages = [
  { src: p1, label: "Developer", x: "5%", y: "8%", w: "220px", rotate: -6, delay: 0 },
  { src: p2, label: "Designer", x: "68%", y: "5%", w: "200px", rotate: 4, delay: 0.15 },
  { src: p3, label: "Photographer", x: "75%", y: "52%", w: "210px", rotate: -3, delay: 0.3 },
  { src: p4, label: "Freelancer", x: "2%", y: "55%", w: "190px", rotate: 5, delay: 0.45 },
];

const particles = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 3,
}));

const ProfileHero = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 60]);
  const imgParallax1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const imgParallax2 = useTransform(scrollYProgress, [0, 1], [0, -90]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] flex items-center overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Mouse glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, hsl(0 75% 45% / 0.06), transparent 60%)`,
        }}
      />

      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/30"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      {/* Pulsing rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[300, 500, 700].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border border-primary/5"
            style={{ width: size, height: size, left: -size / 2, top: -size / 2 }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
      </div>

      {/* Floating profile icons */}
      {profileIcons.map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-card/40 text-primary/40 backdrop-blur-sm"
          style={{
            left: `${12 + i * 20}%`,
            top: `${15 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, i % 2 === 0 ? 10 : -10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
        >
          <Icon className="h-4 w-4" />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <div className="text-center lg:text-left pt-24 lg:pt-0">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6 flex items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground"
            >
              <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">Profile & Portfolio</span>
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="section-badge mb-6 inline-flex"
            >
              <User className="h-3 w-3" /> Portfolio Designs
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mb-6 font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl"
            >
              <span className="block mb-2">Stunning Portfolios</span>
              <span className="block">
                For Every{" "}
                <span className="relative inline-block" style={{ perspective: 500 }}>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingWords[wordIndex]}
                      initial={{ y: 40, opacity: 0, rotateX: -90 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -40, opacity: 0, rotateX: 90 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="gradient-text inline-block"
                    >
                      {rotatingWords[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mb-8 max-w-lg mx-auto lg:mx-0 text-base md:text-lg text-muted-foreground leading-relaxed"
            >
              Developer portfolios, designer showcases, photographer galleries, freelancer resumes — explore beautifully crafted profile website designs.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mb-8 flex flex-wrap justify-center lg:justify-start gap-3"
            >
              {["Pixel Perfect", "Responsive", "Customizable"].map((text, i) => (
                <motion.span
                  key={text}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  <CheckCircle className="h-3 w-3 text-primary" />
                  {text}
                </motion.span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a href="#samples" className="btn-premium">
                Browse Designs <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/contact" className="btn-outline-premium">
                Request Custom
              </Link>
            </motion.div>
          </div>

          {/* Right - Floating Image Collage */}
          <div className="relative hidden lg:block h-[540px]">
            {floatingImages.map((img, i) => (
              <motion.div
                key={img.label}
                className="absolute"
                style={{ left: img.x, top: img.y, width: img.w, y: i % 2 === 0 ? imgParallax1 : imgParallax2 }}
                initial={{ opacity: 0, scale: 0.8, rotate: img.rotate }}
                animate={{ opacity: 1, scale: 1, rotate: img.rotate }}
                transition={{ delay: 0.4 + img.delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  animate={{ y: [0, i % 2 === 0 ? -10 : -6, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                  className="group relative overflow-hidden rounded-2xl border-2 border-border/30 shadow-xl transition-all duration-500 hover:border-primary/40 hover:shadow-[0_12px_40px_-8px_hsl(0_75%_45%/0.25)]"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                  {/* Label */}
                  <motion.div
                    className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-lg border border-border/30 bg-card/70 px-3 py-2 backdrop-blur-md"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + img.delay }}
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                      <User className="h-3 w-3 text-cyan-light" />
                    </div>
                    <span className="text-xs font-semibold text-foreground">{img.label}</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}

            {/* Central floating stat */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: "spring", stiffness: 150 }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center rounded-2xl border border-primary/30 bg-card/80 px-6 py-4 backdrop-blur-xl shadow-2xl"
              >
                <span className="font-display text-3xl font-bold text-cyan-light">50+</span>
                <span className="text-xs text-muted-foreground font-medium">Portfolio Designs</span>
              </motion.div>
            </motion.div>

            {/* Decorative SVG connectors */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-20">
              <motion.line
                x1="25%" y1="30%" x2="50%" y2="50%"
                stroke="hsl(0 75% 45%)" strokeWidth="1" strokeDasharray="6 4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 1, duration: 1.5 }}
              />
              <motion.line
                x1="75%" y1="25%" x2="50%" y2="50%"
                stroke="hsl(0 75% 45%)" strokeWidth="1" strokeDasharray="6 4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 1.2, duration: 1.5 }}
              />
              <motion.line
                x1="80%" y1="70%" x2="50%" y2="50%"
                stroke="hsl(0 75% 45%)" strokeWidth="1" strokeDasharray="6 4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 1.4, duration: 1.5 }}
              />
              <motion.line
                x1="15%" y1="75%" x2="50%" y2="50%"
                stroke="hsl(0 75% 45%)" strokeWidth="1" strokeDasharray="6 4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 1.6, duration: 1.5 }}
              />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-20" />
    </section>
  );
};

export default ProfileHero;
