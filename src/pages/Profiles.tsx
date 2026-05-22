import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ChevronRight, ArrowRight, User, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProfileHero from "@/components/ProfileHero";
import WebsiteCard from "@/components/WebsiteCard";
import SectionHeader from "@/components/SectionHeader";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import { profileSamples, profileCategories } from "@/data/profileData";

const Profiles = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return profileSamples.filter((s) => {
      const matchFilter = activeFilter === "All" || s.category === activeFilter.toLowerCase();
      const matchSearch = !searchQuery || s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Advanced Hero */}
      <ProfileHero />

      {/* Samples */}
      <section id="samples" className="py-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="Samples" title="Profile Design Samples" subtitle="Click any card to explore the design. These are sample showcases you can customize." />

          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {profileCategories.map((f) => (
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
            <h2 className="mx-auto mb-4 max-w-xl font-display text-3xl font-bold text-foreground md:text-4xl">Want a Custom Profile Website?</h2>
            <p className="mx-auto mb-8 max-w-lg text-muted-foreground">Let us build a stunning portfolio or profile website tailored to your personal brand.</p>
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

export default Profiles;
