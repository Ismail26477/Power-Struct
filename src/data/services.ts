import heroConstruction from "@/assets/hero-construction.jpg";
import heroElectrical from "@/assets/hero-electrical.jpg";
import heroSolar from "@/assets/hero-solar.jpg";

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  icon: string;
  features: string[];
  benefits: string[];
  process: { step: string; title: string; description: string }[];
}

export const services: ServiceDetail[] = [
  {
    id: "construction",
    slug: "construction",
    title: "Construction Work",
    tagline: "Building Dreams Into Reality",
    description: "From residential homes to commercial complexes, we deliver world-class construction with precision engineering, quality materials, and timely completion. Our experienced team handles every aspect — from foundation to finishing.",
    image: heroConstruction,
    icon: "🏗️",
    features: [
      "Residential & Commercial Construction",
      "Renovation & Remodeling",
      "Structural Engineering",
      "Interior Fit-Out",
      "Project Management",
      "Architectural Design Support",
    ],
    benefits: [
      "15+ years of experience",
      "On-time project delivery guarantee",
      "ISI-certified materials only",
      "Transparent pricing with no hidden costs",
      "Dedicated project manager assigned",
      "Post-construction support & warranty",
    ],
    process: [
      { step: "01", title: "Consultation", description: "Free site visit and requirement discussion" },
      { step: "02", title: "Design & Planning", description: "Architectural drawings and structural design" },
      { step: "03", title: "Estimation", description: "Detailed cost breakdown and timeline" },
      { step: "04", title: "Construction", description: "Execution with regular progress updates" },
      { step: "05", title: "Handover", description: "Quality inspection and project handover" },
    ],
  },
  {
    id: "electrical",
    slug: "electrical",
    title: "Electrical Services",
    tagline: "Powering Your World Safely",
    description: "Complete electrical solutions from wiring and panel installation to automation and energy management. We handle residential, commercial, and industrial electrical projects with certified electricians and premium components.",
    image: heroElectrical,
    icon: "⚡",
    features: [
      "HT/LT Electrical Installation",
      "Panel Board Manufacturing",
      "Home & Office Wiring",
      "LED Lighting Solutions",
      "Generator Installation",
      "Electrical Safety Audits",
    ],
    benefits: [
      "Licensed & certified electricians",
      "ISI/BIS-certified components",
      "24/7 emergency support",
      "Energy-efficient solutions",
      "Safety compliance guaranteed",
      "Annual maintenance contracts available",
    ],
    process: [
      { step: "01", title: "Assessment", description: "Load calculation and site survey" },
      { step: "02", title: "Design", description: "SLD and wiring layout preparation" },
      { step: "03", title: "Material Procurement", description: "Sourcing certified components" },
      { step: "04", title: "Installation", description: "Professional wiring and panel setup" },
      { step: "05", title: "Testing", description: "Safety testing and commissioning" },
    ],
  },
  {
    id: "solar",
    slug: "solar",
    title: "Solar Installation",
    tagline: "Harnessing the Power of the Sun",
    description: "Go green and save on electricity bills with our premium solar solutions. We design, install, and maintain rooftop and ground-mount solar systems for homes, businesses, and industries — with government subsidy assistance.",
    image: heroSolar,
    icon: "☀️",
    features: [
      "Rooftop Solar Systems",
      "Ground-Mount Solar Plants",
      "On-Grid & Off-Grid Solutions",
      "Solar Water Heaters",
      "EV Charging Stations",
      "Solar Street Lighting",
    ],
    benefits: [
      "Up to 40% government subsidy assistance",
      "25-year panel performance warranty",
      "60-80% electricity bill savings",
      "Free energy audit & consultation",
      "Net metering setup included",
      "Real-time monitoring via mobile app",
    ],
    process: [
      { step: "01", title: "Site Survey", description: "Rooftop assessment and shadow analysis" },
      { step: "02", title: "System Design", description: "Optimal panel layout and sizing" },
      { step: "03", title: "Subsidy Application", description: "Government subsidy documentation" },
      { step: "04", title: "Installation", description: "Professional mounting and wiring" },
      { step: "05", title: "Commissioning", description: "Net metering and monitoring setup" },
    ],
  },
];
