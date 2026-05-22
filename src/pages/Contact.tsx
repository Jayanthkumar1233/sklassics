import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Phone, MapPin, Clock, ChevronRight, ArrowRight, Send, CheckCircle2,
  MessageCircle, Sparkles, Globe, Headphones, Rocket, MousePointer2,
  Building2, Code2, Brain, Palette,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import companyOffice from "@/assets/company/company-office.jpg";
import teamPhoto from "@/assets/company/team-photo.jpg";

const WEB3FORMS_ACCESS_KEY = "6c55b960-9434-4d60-aa94-646dda04d083";

const serviceOptions = [
  "Web Design & Development",
  "AI & Data Science Solutions",
  "Mobile App Development",
  "Wedding Platform Services",
  "Portfolio & Profile Design",
  "Business Consulting",
  "Other",
];

const contactFaqs = [
  { question: "What services does SKLASSICS TECHNOLOGIES offer?", answer: "We offer web design & development, AI & data science solutions, mobile apps, wedding platforms, portfolio design, and business consulting — all tailored to your needs." },
  { question: "How quickly do you respond to inquiries?", answer: "We typically respond within 24 hours on business days. For urgent requests, reach us directly on WhatsApp for instant support." },
  { question: "Do you work with international clients?", answer: "Yes! We serve clients globally. Our team is equipped to handle remote collaborations across time zones with seamless communication." },
  { question: "What is your typical project timeline?", answer: "Timelines vary by scope — small websites take 1–2 weeks, while complex AI solutions or platforms may take 4–8 weeks. We'll provide a clear timeline during consultation." },
  { question: "Do you offer post-launch support?", answer: "Absolutely. We provide ongoing maintenance, updates, and dedicated support packages to keep your project running smoothly." },
];

const contactInfo = [
  { icon: <Mail className="h-5 w-5" />, label: "Email", value: "info@sklassics.com", href: "mailto:info@sklassics.com" },
  { icon: <Phone className="h-5 w-5" />, label: "Phone", value: "6305490580", href: "tel:6305490580" },
  { icon: <MessageCircle className="h-5 w-5" />, label: "WhatsApp", value: "6305490580", href: "https://wa.me/916305490580" },
  { icon: <Clock className="h-5 w-5" />, label: "Office Hours", value: "Mon–Sat, 10:00 AM – 7:00 PM" },
  { icon: <MapPin className="h-5 w-5" />, label: "Location", value: "Rajiv Enclave, Kapra, Yapral, ECIL, Hyderabad, Telangana — 500062" },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  agree: false,
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};

    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Valid email is required";
    }
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.service) e.service = "Please select a service";
    if (!form.message.trim()) e.message = "Message is required";
    if (!form.agree) e.agree = "Please agree to be contacted";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Contact Inquiry from ${form.name} - Sklassics`,
        from_name: "Sklassics Website Contact Form",
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company || "Not provided",
        service: form.service,
        budget: form.budget || "Not provided",
        message: form.message,
        consent: form.agree ? "User agreed to be contacted" : "Not agreed",
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setForm(initialForm);
        setErrors({});
      } else {
        setSubmitError(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setSubmitError("Unable to submit the form right now. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSubmitError("");

    if (errors[field]) {
      setErrors((prev) => {
        const n = { ...prev };
        delete n[field];
        return n;
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-28 pb-24">
        {/* Background effects */}
        <div className="floating-shape top-10 right-10 h-96 w-96 bg-primary/15" style={{ animation: "float 8s ease-in-out infinite" }} />
        <div className="floating-shape -bottom-20 -left-20 h-80 w-80 bg-primary/8" style={{ animation: "pulse-glow 6s ease-in-out infinite" }} />
        <div className="floating-shape top-1/3 left-1/4 h-64 w-64 bg-primary/5" style={{ animation: "pulse-glow 10s ease-in-out infinite 2s" }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        {/* Particles */}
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

        {/* Decorative rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
          style={{ width: 500, height: 500 }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/5"
          style={{ width: 700, height: 700 }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: Text */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground font-medium">Contact</span>
              </div>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="section-badge mb-6 inline-block"
              >
                <Sparkles className="h-3 w-3" /> Get in Touch
              </motion.span>
              <h1 className="mb-4 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  Let's Build Something{" "}
                </motion.span>
                <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="gradient-text">
                  Extraordinary
                </motion.span>
              </h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mb-4 max-w-xl text-lg text-muted-foreground">
                Have a project idea, need a consultation, or want to explore our services? We're here to turn your vision into reality.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mb-8 max-w-md text-sm font-medium text-primary/80 italic">
                "Your success is our mission — let's start the conversation."
              </motion.p>

              {/* Quick action buttons */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-wrap gap-4">
                <a href="https://wa.me/916305490580" target="_blank" rel="noopener noreferrer" className="btn-premium">
                  Chat on WhatsApp <MessageCircle className="h-4 w-4" />
                </a>
                <a href="mailto:info@sklassics.com" className="btn-outline-premium">
                  Send Email <Mail className="h-4 w-4" />
                </a>
              </motion.div>

              {/* Mini highlights */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex flex-wrap gap-6">
                {[
                  { icon: <Clock className="h-4 w-4" />, text: "24hr Response" },
                  { icon: <Globe className="h-4 w-4" />, text: "Global Clients" },
                  { icon: <Headphones className="h-4 w-4" />, text: "Dedicated Support" },
                ].map((h) => (
                  <div key={h.text} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="text-primary">{h.icon}</span>
                    {h.text}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Floating images */}
            <div className="relative hidden lg:block h-[520px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="absolute top-8 left-4 z-20"
              >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-primary/30 shadow-[0_20px_60px_-12px_hsl(0_75%_45%/0.3)] w-[300px]">
                    <img src={companyOffice} alt="Our Office" className="h-[200px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Our Office</span>
                      <p className="text-xs text-muted-foreground mt-1">Visit us in Hyderabad</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 4 }}
                animate={{ opacity: 1, scale: 1, rotate: 4 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 100 }}
                className="absolute bottom-8 right-0 z-30"
              >
                <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="overflow-hidden rounded-2xl border-2 border-border/50 shadow-lg w-[260px]">
                    <img src={teamPhoto} alt="Our Team" className="h-[170px] w-full object-cover" />
                    <div className="bg-card p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Our Team</span>
                      <p className="text-xs text-muted-foreground mt-1">Ready to help you</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Decorative contact cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute top-4 right-8 z-10"
              >
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="glass-card p-4 w-[180px]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                        <Mail className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-xs font-semibold">Email Us</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">info@sklassics.com</p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-[35%] left-0 z-10"
              >
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                  <div className="glass-card p-4 w-[180px]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                        <Phone className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-xs font-semibold">Call Us</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">6305490580</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Rotating ring */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full border border-primary/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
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
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Scroll to connect</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <MousePointer2 className="h-4 w-4 text-primary" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════ SERVICES WE HELP WITH ═══════════════ */}
      <section className="py-16 border-y border-border/30" style={{ background: "linear-gradient(135deg, hsl(215 50% 5%), hsl(215 45% 10%))" }}>
        <div className="container mx-auto px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <Code2 className="h-6 w-6" />, title: "Web Development", desc: "Websites, web apps & e-commerce" },
              { icon: <Brain className="h-6 w-6" />, title: "AI Solutions", desc: "ML, NLP, computer vision & more" },
              { icon: <Palette className="h-6 w-6" />, title: "Design Services", desc: "UI/UX, branding & portfolios" },
              { icon: <Rocket className="h-6 w-6" />, title: "Business Growth", desc: "Consulting, strategy & support" },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 rounded-xl border border-border/30 bg-card/50 p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">{s.icon}</div>
                <div>
                  <h3 className="font-display text-base font-semibold">{s.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CONTACT SPLIT ═══════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Contact" title="Send Us a Message" subtitle="Fill out the form below and our team will get back to you within 24 hours." />

          <div className="grid gap-12 lg:grid-cols-5">
            {/* Left - Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <h3 className="mb-4 font-display text-2xl font-bold">Contact Information</h3>
              <p className="mb-8 text-sm text-muted-foreground leading-relaxed">
                SKLASSICS TECHNOLOGIES PVT LTD is your trusted partner for web development, AI solutions, and digital innovation. Reach out anytime — we're happy to help.
              </p>

              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">{item.icon}</div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-foreground">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map card */}
              <div className="mt-8 glass-card overflow-hidden">
                <div className="flex h-44 items-center justify-center bg-muted/50 relative">
                  <div className="absolute inset-0 opacity-[0.03]" style={{
                    backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }} />
                  <div className="text-center relative z-10">
                    <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                      <MapPin className="mx-auto mb-2 h-10 w-10 text-primary" />
                    </motion.div>
                    <p className="font-display text-base font-semibold">Hyderabad, India</p>
                    <p className="text-xs text-muted-foreground mt-1">Kapra, Yapral, ECIL — Telangana 500062</p>
                  </div>
                </div>
              </div>

              {/* Social proof */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-8 glass-card p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Building2 className="h-5 w-5 text-primary" />
                  <span className="font-display text-sm font-semibold">Why Choose Us</span>
                </div>
                <div className="space-y-2">
                  {["50+ Projects Delivered", "Trusted by 40+ Businesses", "24-Hour Response Time", "Post-Launch Support"].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="text-xs text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="glass-card p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center py-16 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <CheckCircle2 className="mb-4 h-20 w-20 text-primary" />
                      </motion.div>
                      <h3 className="mb-2 font-display text-2xl font-bold">Thank You!</h3>
                      <p className="text-muted-foreground max-w-sm">Your message has been submitted successfully. Our team will get back to you within 24 hours.</p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setForm(initialForm);
                          setSubmitError("");
                          setErrors({});
                        }}
                        className="btn-premium mt-6"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                      <div className="mb-4">
                        <h3 className="font-display text-xl font-semibold">Tell Us About Your Project</h3>
                        <p className="mt-1 text-xs text-muted-foreground">Fill in the details and we'll reach out with the best solution.</p>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full Name *</label>
                          <input type="text" value={form.name} onChange={(e) => updateField("name", e.target.value)} className="input-premium" placeholder="John Doe" />
                          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email *</label>
                          <input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} className="input-premium" placeholder="you@email.com" />
                          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone *</label>
                          <input type="tel" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} className="input-premium" placeholder="+91 XXXXX XXXXX" />
                          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</label>
                          <input type="text" value={form.company} onChange={(e) => updateField("company", e.target.value)} className="input-premium" placeholder="Your company name" />
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Service Needed *</label>
                          <select value={form.service} onChange={(e) => updateField("service", e.target.value)} className="input-premium">
                            <option value="">Select service</option>
                            {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                          {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service}</p>}
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Budget Range</label>
                          <select value={form.budget} onChange={(e) => updateField("budget", e.target.value)} className="input-premium">
                            <option value="">Select range</option>
                            <option value="<25k">Under ₹25,000</option>
                            <option value="25k-50k">₹25,000 – ₹50,000</option>
                            <option value="50k-1L">₹50,000 – ₹1,00,000</option>
                            <option value="1L-5L">₹1,00,000 – ₹5,00,000</option>
                            <option value="5L+">₹5,00,000+</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Project Details *</label>
                        <textarea rows={4} value={form.message} onChange={(e) => updateField("message", e.target.value)} className="input-premium resize-none" placeholder="Describe your project goals, requirements, and timeline..." />
                        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
                      </div>

                      <div className="flex items-start gap-3">
                        <input type="checkbox" id="agree" checked={form.agree} onChange={(e) => updateField("agree", e.target.checked)} className="mt-1 h-4 w-4 rounded border-border accent-primary" />
                        <label htmlFor="agree" className="text-sm text-muted-foreground">
                          I agree to be contacted by SKLASSICS TECHNOLOGIES regarding my inquiry.
                        </label>
                      </div>
                      {errors.agree && <p className="text-xs text-destructive">{errors.agree}</p>}

                      {submitError && (
                        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                          {submitError}
                        </div>
                      )}

                      <button type="submit" disabled={isSubmitting} className="btn-premium w-full disabled:cursor-not-allowed disabled:opacity-60">
                        {isSubmitting ? "Submitting..." : "Submit Inquiry"} <Send className="h-4 w-4" />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="FAQ" title="Frequently Asked Questions" subtitle="Find answers to common questions about working with us." />
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-3">
              {contactFaqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="glass-card overflow-hidden border-none px-6">
                  <AccordionTrigger className="py-4 font-display text-left text-base font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, hsl(215 50% 5%), hsl(0 75% 45% / 0.08), hsl(215 45% 10%))" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="mx-auto mb-4 max-w-xl font-display text-3xl font-bold text-foreground md:text-4xl">
              Ready to <span className="gradient-text">Get Started?</span>
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-muted-foreground">
              Whether it's a website, AI solution, or business consultation — we're just a message away.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="https://wa.me/916305490580" target="_blank" rel="noopener noreferrer" className="btn-premium">
                Chat on WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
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

export default Contact;
