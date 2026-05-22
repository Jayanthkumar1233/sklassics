import { ExternalLink, Star, ArrowUpRight, Eye } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";

interface WebsiteCardProps {
  name: string;
  description: string;
  category: string;
  url: string;
  badge?: string;
  image?: string;
  index?: number;
}

const badgeConfig: Record<string, { bg: string; dot: string }> = {
  Popular: { bg: "bg-cyan/15 text-cyan-light border-cyan/20", dot: "bg-cyan-light" },
  Trusted: { bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", dot: "bg-emerald-400" },
  Premium: { bg: "bg-purple-500/10 text-purple-400 border-purple-500/20", dot: "bg-purple-400" },
  Recommended: { bg: "bg-blue-500/10 text-blue-400 border-blue-500/20", dot: "bg-blue-400" },
  "Top Pick": { bg: "bg-amber-500/10 text-amber-400 border-amber-500/20", dot: "bg-amber-400" },
  New: { bg: "bg-primary/15 text-cyan-light border-primary/25", dot: "bg-cyan-light" },
};

const categoryLabels: Record<string, string> = {
  hindu: "Hindu",
  muslim: "Muslim",
  christian: "Christian",
};

const WebsiteCard = ({ name, description, category, url, badge, image, index = 0 }: WebsiteCardProps) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const bc = badge ? badgeConfig[badge] : null;

  return (
    <motion.a
      ref={cardRef}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 800,
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-card cursor-pointer will-change-transform transition-shadow duration-500 hover:shadow-[0_20px_60px_-15px_hsl(0_75%_45%/0.25)] hover:border-primary/40"
    >
      {/* Shine overlay on hover */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(105deg, transparent 40%, hsl(0 0% 100% / 0.04) 45%, hsl(0 0% 100% / 0.08) 50%, hsl(0 0% 100% / 0.04) 55%, transparent 60%)",
          backgroundSize: "200% 200%",
        }}
        animate={isHovered ? { backgroundPosition: ["0% 0%", "200% 200%"] } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      {/* Image section */}
      {image && (
        <div className="relative h-52 w-full overflow-hidden">
          <motion.img
            src={image}
            alt={name}
            className="h-full w-full object-cover"
            animate={{ scale: isHovered ? 1.12 : 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            loading="lazy"
          />

          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badge */}
          {bc && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 + 0.3 }}
              className={`absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${bc.bg}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${bc.dot} animate-pulse`} />
              {badge}
            </motion.span>
          )}

          {/* Hover action buttons */}
          <div className="absolute inset-0 z-20 flex items-center justify-center gap-3">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={isHovered ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-primary/20 text-cyan-light backdrop-blur-md shadow-lg"
            >
              <Eye className="h-5 w-5" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={isHovered ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.8 }}
              transition={{ duration: 0.3, delay: 0.06 }}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border/50 bg-card/60 text-foreground backdrop-blur-md shadow-lg"
            >
              <ArrowUpRight className="h-5 w-5" />
            </motion.div>
          </div>

          {/* Category pill on image bottom */}
          <div className="absolute bottom-3 left-3 z-10">
            <span className="inline-flex items-center gap-1 rounded-full border border-border/40 bg-background/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-md">
              <Star className="h-2.5 w-2.5 text-primary" />
              {categoryLabels[category] || category}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 relative">
        {/* Glow line at top */}
        <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <h3 className="mb-1.5 font-display text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-cyan-light">
          {name}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {description}
        </p>

        {/* CTA row */}
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center gap-1.5 text-sm font-semibold text-primary"
            animate={{ x: isHovered ? 4 : 0 }}
            transition={{ duration: 0.3 }}
          >
            Visit Website
            <motion.span
              animate={{ x: isHovered ? 4 : 0, rotate: isHovered ? -45 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </motion.span>
          </motion.div>

          {/* Animated arrow circle */}
          <motion.div
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-cyan-light"
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.div>
        </div>
      </div>
    </motion.a>
  );
};

export default WebsiteCard;
