import designMain from "@/assets/wedding-designs/design-main.jpg";
import goldenWedding from "@/assets/wedding-designs/golden-wedding.jpg";
import design1 from "@/assets/wedding-designs/design1.jpg";
import design2 from "@/assets/wedding-designs/design2.jpg";
import design3 from "@/assets/wedding-designs/design3.jpg";
import design4 from "@/assets/wedding-designs/design4.jpg";
import design5 from "@/assets/wedding-designs/design5.jpg";
import design6 from "@/assets/wedding-designs/design6.jpg";
import design7 from "@/assets/wedding-designs/design7.jpg";
import design8 from "@/assets/wedding-designs/design8.jpg";

export interface WeddingDesign {
  id: string;
  name: string;
  description: string;
  url: string;
  image: string;
  badge?: string;
}

export const weddingDesigns: WeddingDesign[] = [
  {
    id: "wd-main",
    name: "Sklassics Main Design",
    description: "Our flagship wedding website with stunning animations, navbar, and modern UI.",
    url: "https://sklassicsweddingdesignmain.vercel.app/",
    image: designMain,
    badge: "Featured",
  },
  {
    id: "wd-golden",
    name: "Golden Wedding",
    description: "Elegant dark theme with golden mandala art and divine blessings aesthetic.",
    url: "https://goldenweddingdesign.vercel.app/",
    image: goldenWedding,
    badge: "Popular",
  },
  {
    id: "wd-1",
    name: "Royal Gold Design",
    description: "Rich gold mandala on dark background with royal wedding vibes.",
    url: "https://sklassicsweddingdesign1.vercel.app/",
    image: design1,
    badge: "Premium",
  },
  {
    id: "wd-2",
    name: "Crimson & Gold",
    description: "Bold red accents with golden mandala — passionate and vibrant.",
    url: "https://sklassicsweddingdesign2.vercel.app/",
    image: design2,
    badge: "Top Pick",
  },
  {
    id: "wd-3",
    name: "Dark Crimson",
    description: "Deep red tones with subtle mandala patterns for a dramatic feel.",
    url: "https://sklassicsweddingdesign3.vercel.app/",
    image: design3,
  },
  {
    id: "wd-4",
    name: "Teal & Gold",
    description: "Dark teal theme with golden accents and elegant mandala backdrop.",
    url: "https://sklassicsweddingdesign4.vercel.app/",
    image: design4,
    badge: "Trusted",
  },
  {
    id: "wd-5",
    name: "Emerald Elegance",
    description: "Deep emerald green with golden highlights and floating particles.",
    url: "https://sklassicsweddingdesign5.vercel.app/",
    image: design5,
  },
  {
    id: "wd-6",
    name: "Forest Green",
    description: "Rich forest green palette with subtle mandala and particle effects.",
    url: "https://sklassicsweddingdesign6.vercel.app/",
    image: design6,
  },
  {
    id: "wd-7",
    name: "Classic Green & Gold",
    description: "Full navbar design with hero title and clean green-gold aesthetic.",
    url: "https://sklassicsweddingdesign7.vercel.app/",
    image: design7,
    badge: "New",
  },
  {
    id: "wd-8",
    name: "Midnight Teal",
    description: "Dark teal with green-glow mandala and elegant countdown timer.",
    url: "https://sklassicsweddingdesign8.vercel.app/",
    image: design8,
  },
];
