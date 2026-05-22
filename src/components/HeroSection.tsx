import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Heart, Star, MapPin, CheckCircle } from "lucide-react";

import heroCouple from "@/assets/hero/hero-couple.jpg";
import heroFlowers from "@/assets/hero/hero-flowers.jpg";
import heroRings from "@/assets/hero/hero-rings.jpg";
import heroVenue from "@/assets/hero/hero-venue.jpg";

const heroWords = ["Perfect", "Dream", "Elegant", "Beautiful"];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 3,
}));

const featurePills = [
  { icon: CheckCircle, text: "Verified Platforms" },
  { icon: CheckCircle, text: "Multi-Faith" },
  { icon: CheckCircle, text: "24/7 Support" },
];

const HeroSection = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 60]);
  const imgParallax1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const imgParallax2 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const imgParallax3 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [0, -5]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % heroWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const subtitle = "Helping you discover the best wedding platforms and support services in one place.";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/30"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -30, 0], opacity: [0, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Mouse-following glow */}
      <motion.div
        className="pointer-events-none absolute h-[400px] w-[400px] rounded-full opacity-15 blur-[100px]"
        style={{ background: "radial-gradient(circle, hsl(var(--primary)), transparent 70%)" }}
        animate={{ x: mousePos.x * 3, y: mousePos.y * 3 }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />

      {/* Gradient orbs */}
      <motion.div
        className="floating-shape top-10 -left-20 h-[350px] w-[350px] bg-primary/10"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="floating-shape -bottom-10 right-1/3 h-[400px] w-[400px] bg-secondary/10"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Main content */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="container mx-auto px-4 relative z-10"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="section-badge mb-8 inline-flex relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5" />
                  Your Wedding Journey Starts Here
                </span>
                <motion.span
                  className="absolute inset-0 -skew-x-12"
                  style={{ background: "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.15), transparent)" }}
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                />
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-6 max-w-2xl font-display text-4xl font-bold leading-[1.1] md:text-5xl lg:text-6xl xl:text-7xl mx-auto lg:mx-0"
            >
              <span className="block">
                Find the{" "}
                <span className="relative inline-block min-w-[180px] md:min-w-[240px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={heroWords[wordIndex]}
                      initial={{ y: 40, opacity: 0, rotateX: -90 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -40, opacity: 0, rotateX: 90 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="gradient-text inline-block"
                    >
                      {heroWords[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                  <motion.svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 8"
                    fill="none"
                  >
                    <motion.path
                      d="M2 6C50 2 150 2 198 6"
                      stroke="hsl(var(--primary))"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, delay: 1 }}
                    />
                  </motion.svg>
                </span>
              </span>
              <motion.span
                className="block mt-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Wedding Platform
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mb-8 max-w-xl text-base text-muted-foreground md:text-lg leading-relaxed mx-auto lg:mx-0"
            >
              {subtitle.split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.8 + i * 0.04 }}
                  className="inline-block mr-[0.3em]"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8"
            >
              {featurePills.map((pill, i) => (
                <motion.div
                  key={pill.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3 + i * 0.15, type: "spring", stiffness: 200 }}
                  className="flex items-center gap-2 rounded-full border border-border bg-card/50 backdrop-blur-sm px-4 py-2 text-sm text-muted-foreground"
                >
                  <pill.icon className="h-4 w-4 text-primary" />
                  {pill.text}
                </motion.div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="flex flex-col items-center lg:items-start gap-4 sm:flex-row"
            >
              <motion.a
                href="#wedding-sites"
                className="btn-premium group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Websites
                <motion.span className="inline-block" animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </motion.a>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                <Link to="/contact" className="btn-outline-premium">Contact Us</Link>
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
              className="mt-12 hidden lg:flex items-center gap-3"
            >
              <motion.div
                className="h-10 w-6 rounded-full border-2 border-muted-foreground/20 flex justify-center pt-2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div
                  className="h-2 w-1 rounded-full bg-primary"
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
              <span className="text-xs text-muted-foreground/50 uppercase tracking-widest">Scroll to explore</span>
            </motion.div>
          </div>

          {/* Right: Animated Image Collage */}
          <div className="relative h-[500px] md:h-[600px] lg:h-[650px] hidden md:block">
            {/* Main couple image - large, center-right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              style={{ y: imgParallax1, rotate: imgRotate }}
              className="absolute top-4 right-0 w-[280px] md:w-[320px] lg:w-[360px] z-20"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative group"
              >
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/40 to-primary/10 blur-sm opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative overflow-hidden rounded-2xl border-2 border-primary/20">
                  <img
                    src={heroCouple}
                    alt="Wedding couple"
                    className="w-full h-[350px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
                {/* Floating label */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.8 }}
                  className="absolute -bottom-3 -left-4 rounded-xl border border-border bg-card/90 backdrop-blur-md px-4 py-2.5 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1">
                      <Heart className="h-4 w-4 text-primary fill-primary" />
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    </div>
                    <span className="text-xs font-semibold text-foreground">25K+ Happy Couples</span>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Flowers image - top left, smaller */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, x: -30, y: -30 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
              style={{ y: imgParallax2 }}
              className="absolute top-0 left-0 w-[160px] md:w-[180px] lg:w-[200px] z-10"
            >
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, -2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="relative group"
              >
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-primary/30 to-transparent blur-sm opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="relative overflow-hidden rounded-xl border border-primary/15">
                  <img
                    src={heroFlowers}
                    alt="Wedding flowers"
                    className="w-full h-[160px] md:h-[180px] object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/40" />
                </div>
              </motion.div>
            </motion.div>

            {/* Rings image - bottom left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, x: -20, y: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              style={{ y: imgParallax3 }}
              className="absolute bottom-16 left-4 w-[150px] md:w-[170px] lg:w-[190px] z-30"
            >
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="relative group"
              >
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-primary/30 to-transparent blur-sm opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="relative overflow-hidden rounded-xl border border-primary/15">
                  <img
                    src={heroRings}
                    alt="Wedding rings"
                    className="w-full h-[150px] md:h-[170px] object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                </div>
                {/* Mini badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.2, type: "spring" }}
                  className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
                >
                  <Sparkles className="h-4 w-4" />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Venue image - bottom right, medium */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, x: 30, y: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
              style={{ y: imgParallax2 }}
              className="absolute bottom-0 right-4 w-[180px] md:w-[200px] lg:w-[220px] z-10"
            >
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [0, -1.5, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="relative group"
              >
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-primary/20 to-transparent blur-sm opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="relative overflow-hidden rounded-xl border border-primary/15">
                  <img
                    src={heroVenue}
                    alt="Wedding venue"
                    className="w-full h-[200px] md:h-[230px] object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
                </div>
                {/* Stats label */}
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2 }}
                  className="absolute -left-6 top-4 rounded-lg border border-border bg-card/90 backdrop-blur-md px-3 py-2 shadow-xl"
                >
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Platforms</p>
                  <p className="text-lg font-bold text-primary font-display">120+</p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Decorative connecting lines */}
            <svg className="absolute inset-0 w-full h-full z-0 opacity-10 pointer-events-none" viewBox="0 0 500 600">
              <motion.line
                x1="100" y1="90" x2="300" y2="50"
                stroke="hsl(var(--primary))"
                strokeWidth="1"
                strokeDasharray="5 5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1.5 }}
              />
              <motion.line
                x1="95" y1="180" x2="80" y2="380"
                stroke="hsl(var(--primary))"
                strokeWidth="1"
                strokeDasharray="5 5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1.8 }}
              />
              <motion.line
                x1="350" y1="420" x2="200" y2="480"
                stroke="hsl(var(--primary))"
                strokeWidth="1"
                strokeDasharray="5 5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 2.1 }}
              />
            </svg>

            {/* Pulsing ring decoration */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full border border-primary/5 z-0"
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.05, 0.1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] rounded-full border border-primary/5 z-0"
              animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
          </div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
