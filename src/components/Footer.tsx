import { Link } from "react-router-dom";
import {
  Heart,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  Sparkles,
  Globe,
  Code,
  Brain,
  Users,
  Award,
  Zap,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import logo from "../assets/logo_footer.png";

const socialLinks = [
  {
    Icon: Facebook,
    label: "Facebook",
    href: "#",
    color:
      "hover:bg-[hsl(220_46%_48%/0.2)] hover:border-[hsl(220_46%_48%/0.5)]",
  },
  {
    Icon: Instagram,
    label: "Instagram",
    href: "#",
    color:
      "hover:bg-[hsl(340_75%_54%/0.2)] hover:border-[hsl(340_75%_54%/0.5)]",
  },
  {
    Icon: Twitter,
    label: "Twitter",
    href: "#",
    color:
      "hover:bg-[hsl(203_89%_53%/0.2)] hover:border-[hsl(203_89%_53%/0.5)]",
  },
  {
    Icon: Youtube,
    label: "Youtube",
    href: "#",
    color:
      "hover:bg-[hsl(0_100%_50%/0.2)] hover:border-[hsl(0_100%_50%/0.5)]",
  },
  {
    Icon: Linkedin,
    label: "LinkedIn",
    href: "#",
    color:
      "hover:bg-[hsl(210_70%_45%/0.2)] hover:border-[hsl(210_70%_45%/0.5)]",
  },
];

const siteMap = {
  Explore: [
    { label: "Home", to: "/", icon: Globe },
    { label: "Wedding Sites", to: "/wedding", icon: Heart },
    { label: "Web Designs", to: "/web-designs", icon: Code },
    { label: "AI Projects", to: "/ai-projects", icon: Brain },
  ],
  Company: [
    { label: "About Us", to: "/about", icon: Users },
    { label: "Our Works", to: "/works", icon: Award },
    { label: "Profiles", to: "/profiles", icon: Users },
    { label: "Contact", to: "/contact", icon: Mail },
  ],
};

const stats = [
  { value: "50+", label: "Projects Delivered", icon: Zap },
  { value: "30+", label: "AI Solutions", icon: Brain },
  { value: "100+", label: "Happy Clients", icon: Users },
  { value: "5+", label: "Years Experience", icon: Award },
];

const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [email, setEmail] = useState("");
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden border-t border-border/50"
      style={{ background: "hsl(215 50% 4%)" }}
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--cyan-light)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--cyan-light)) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Decorative orbs */}
      <div
        className="absolute -right-40 -top-40 h-80 w-80 rounded-full opacity-10 blur-[100px]"
        style={{ background: "hsl(var(--primary))" }}
      />
      <div
        className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full opacity-10 blur-[100px]"
        style={{ background: "hsl(var(--cyan-dark))" }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-5 blur-[120px]"
        style={{ background: "hsl(var(--primary))" }}
      />

      {/* Scroll to top */}
      <div className="container relative mx-auto px-4">
        <motion.button
          onClick={scrollToTop}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          whileHover={{
            y: -6,
            boxShadow: "0 12px 40px hsl(var(--primary) / 0.4)",
          }}
          whileTap={{ scale: 0.9 }}
          className="absolute -top-6 right-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-card text-cyan-light shadow-lg transition-all duration-300 hover:border-primary/80 hover:bg-primary/20"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      </div>

      {/* Stats Ticker */}
      <div className="container mx-auto px-4 pb-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              onHoverStart={() => setHoveredStat(i)}
              onHoverEnd={() => setHoveredStat(null)}
              className="group relative cursor-default overflow-hidden rounded-2xl border border-border/50 p-5 text-center transition-all duration-500"
              style={{ background: "hsl(215 45% 8%)" }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(var(--primary) / 0.08), transparent)",
                }}
              />

              <motion.div
                animate={
                  hoveredStat === i
                    ? { rotate: [0, -10, 10, 0], scale: 1.2 }
                    : { scale: 1 }
                }
                transition={{ duration: 0.5 }}
                className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10"
              >
                <stat.icon className="h-5 w-5 text-cyan-light" />
              </motion.div>

              <div className="font-display text-2xl font-bold text-foreground md:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Newsletter CTA */}
      <div className="container mx-auto px-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 p-8 md:p-12"
          style={{
            background:
              "linear-gradient(135deg, hsl(215 45% 8%), hsl(var(--primary) / 0.06), hsl(215 45% 8%))",
          }}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ backgroundPosition: ["0% 0%", "200% 200%"] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(var(--cyan-dark) / 0.1) 0%, transparent 50%)",
              backgroundSize: "200% 200%",
            }}
          />

          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative flex flex-col items-center gap-8 lg:flex-row">
            <div className="flex-1 text-center lg:text-left">
              <div className="mb-3 flex items-center justify-center gap-2 lg:justify-start">
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Sparkles className="h-5 w-5 text-cyan-light" />
                </motion.div>
                <span className="text-xs font-semibold uppercase tracking-widest text-cyan-light">
                  Stay Updated
                </span>
              </div>

              <h3 className="mb-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                Get Exclusive Updates
              </h3>

              <p className="max-w-md text-sm text-muted-foreground md:text-base">
                Subscribe for the latest projects, AI innovations, and wedding
                platform recommendations.
              </p>
            </div>

            <div className="w-full flex-shrink-0 lg:w-auto">
              <div className="flex max-w-md flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-premium w-full pl-11"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-premium whitespace-nowrap"
                >
                  Subscribe
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>

              <p className="mt-2 text-center text-xs text-muted-foreground/50 sm:text-left">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main footer grid */}
      <div className="container mx-auto px-4 pb-12">
        <div className="section-divider mb-12" />

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid gap-10 md:grid-cols-2 lg:grid-cols-12"
        >
          {/* Brand */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6 },
              },
            }}
            className="lg:col-span-4"
          >
            <Link to="/" className="mb-5 flex items-center">
              <motion.img
                src={logo}
                alt="Sklassics "
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.3 }}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mb-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Your one-stop destination for cutting-edge AI projects, stunning
              web designs, professional portfolios, and multi-faith wedding
              platform discovery.
            </p>

            {/* Socials */}
            <div className="flex gap-2.5">
              {socialLinks.map(({ Icon, label, href, color }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    delay: 0.5 + i * 0.08,
                    type: "spring",
                    stiffness: 200,
                  }}
                  whileHover={{ y: -3 }}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 text-muted-foreground transition-all duration-300 ${color}`}
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Sitemap columns */}
          {Object.entries(siteMap).map(([title, links]) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6 },
                },
              }}
              className="lg:col-span-2"
            >
              <h4 className="mb-5 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-widest text-cyan-light">
                <span
                  className="h-px w-5"
                  style={{ background: "hsl(var(--primary) / 0.5)" }}
                />
                {title}
              </h4>

              <ul className="space-y-3">
                {links.map((l, i) => (
                  <motion.li
                    key={l.to}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.06 }}
                  >
                    <Link
                      to={l.to}
                      className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:text-cyan-light"
                    >
                      <l.icon className="h-3.5 w-3.5 opacity-40 transition-opacity group-hover:opacity-100" />
                      {l.label}
                      <ExternalLink className="ml-auto h-3 w-3 opacity-0 transition-opacity group-hover:opacity-50" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact Info */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6 },
              },
            }}
            className="lg:col-span-4"
          >
            <h4 className="mb-5 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-widest text-cyan-light">
              <span
                className="h-px w-5"
                style={{ background: "hsl(var(--primary) / 0.5)" }}
              />
              Get In Touch
            </h4>

            <ul className="space-y-4">
              {[
                {
                  Icon: Mail,
                  text: "info@sklassics.com",
                  href: "mailto:info@sklassics.com",
                },
                {
                  Icon: Phone,
                  text: "+91 9392732341",
                  href: "tel:+919392732341",
                },
                { Icon: MapPin, text: "Hyderabad, India", href: "#" },
              ].map(({ Icon, text, href }, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <a
                    href={href}
                    className="group flex items-center gap-3 transition-all duration-300 hover:translate-x-1"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/50 transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10"
                      style={{ background: "hsl(215 45% 8%)" }}
                    >
                      <Icon className="h-4 w-4 text-cyan-light/70 transition-colors group-hover:text-cyan-light" />
                    </span>

                    <span className="text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                      {text}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Working hours */}
            <div
              className="mt-6 rounded-xl border border-border/30 p-4"
              style={{ background: "hsl(215 45% 7%)" }}
            >
              <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-light/60">
                Working Hours
              </div>

              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Mon – Fri</span>
                  <span className="text-foreground/70">
                    10:00 AM – 7:00 PM
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Sat - Sun</span>
                  <span className="text-foreground/70">
                    10:00 AM – 5:00 PM
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="border-t border-border/20"
        style={{ background: "hsl(215 50% 3%)" }}
      >
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-5 md:flex-row">
          <p className="text-xs text-muted-foreground/50">
            © {new Date().getFullYear()} All rights reserved.
          </p>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground/40">
            <span>Crafted with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="h-3 w-3 fill-cyan-light/40 text-cyan-light/60" />
            </motion.span>
            <span>in India</span>
          </div>

          <div className="flex gap-5 text-xs text-muted-foreground/50">
            <Link
              to="/contact"
              className="transition-colors hover:text-cyan-light"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="transition-colors hover:text-cyan-light"
            >
              Terms of Service
            </Link>
            <Link
              to="/contact"
              className="transition-colors hover:text-cyan-light"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;