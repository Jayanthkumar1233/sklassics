import { motion } from "framer-motion";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
}

const SectionHeader = ({ badge, title, subtitle, className = "", light }: SectionHeaderProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6 }}
    className={`mb-12 text-center ${className}`}
  >
    {badge && <span className="section-badge mb-4 inline-block">{badge}</span>}
    <h2 className={`section-title mb-4 ${light ? "text-ivory" : ""}`}>{title}</h2>
    {subtitle && <p className={`section-subtitle ${light ? "text-ivory/60" : ""}`}>{subtitle}</p>}
  </motion.div>
);

export default SectionHeader;
