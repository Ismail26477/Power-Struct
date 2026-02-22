import projectConstruction1 from "@/assets/project-construction-1.jpg";
import projectConstruction2 from "@/assets/project-construction-2.jpg";
import projectConstruction3 from "@/assets/project-construction-3.jpg";
import projectConstruction4 from "@/assets/project-construction-4.jpg";
import projectConstruction5 from "@/assets/project-construction-5.jpg";
import projectConstruction6 from "@/assets/project-construction-6.jpg";
import projectElectrical1 from "@/assets/project-electrical-1.jpg";
import projectElectrical2 from "@/assets/project-electrical-2.jpg";
import projectElectrical3 from "@/assets/project-electrical-3.jpg";
import projectElectrical4 from "@/assets/project-electrical-4.jpg";
import projectSolar1 from "@/assets/project-solar-1.jpg";
import projectSolar2 from "@/assets/project-solar-2.jpg";
import projectSolar3 from "@/assets/project-solar-3.jpg";
import projectSolar4 from "@/assets/project-solar-4.jpg";
import beforeCommercial from "@/assets/before-commercial.jpg";
import beforeVilla from "@/assets/before-villa.jpg";
import beforeApartment from "@/assets/before-apartment.jpg";

export type ProjectCategory = "all" | "construction" | "electrical" | "solar";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  fullDescription: string;
  location: string;
  duration: string;
  value: string;
  images: string[];
  features: string[];
  beforeAfter?: { before: string; after: string; label: string }[];
}

export const projects: Project[] = [
  {
    id: "modern-villa",
    title: "Modern Villa Construction",
    category: "construction",
    description: "Luxury 4-bedroom villa with contemporary design and premium finishes.",
    fullDescription: "A stunning 4-bedroom modern villa featuring open-plan living, floor-to-ceiling glass, imported marble flooring, and a private infinity pool. Built with earthquake-resistant RCC structure and green building practices.",
    location: "Green Valley Township",
    duration: "14 Months",
    value: "₹2.5 Cr",
    images: [projectConstruction1, projectConstruction3],
    features: ["RCC Frame Structure", "Imported Marble Flooring", "Smart Home Automation", "Infinity Pool", "Landscape Garden"],
    beforeAfter: [{ before: beforeVilla, after: projectConstruction1, label: "Exterior Transformation" }],
  },
  {
    id: "commercial-renovation",
    title: "Commercial Building Renovation",
    category: "construction",
    description: "Complete renovation of 6-story commercial complex with modern facade.",
    fullDescription: "Full-scale renovation including structural reinforcement, new ACP facade cladding, upgraded elevator systems, and modern office interiors. LEED-certified green building standards were followed.",
    location: "Business District",
    duration: "8 Months",
    value: "₹1.8 Cr",
    images: [projectConstruction2, projectConstruction4],
    features: ["Structural Reinforcement", "ACP Facade Cladding", "LEED Certification", "Elevator Upgrade", "Fire Safety Systems"],
    beforeAfter: [{ before: beforeCommercial, after: projectConstruction2, label: "Facade Renovation" }],
  },
  {
    id: "industrial-complex",
    title: "Industrial Warehouse Complex",
    category: "construction",
    description: "50,000 sq ft industrial warehouse with steel structure and loading docks.",
    fullDescription: "Pre-engineered steel building spanning 50,000 sq ft with 12m clear height, 4 loading docks, automated rolling shutters, and heavy-duty epoxy flooring designed for manufacturing operations.",
    location: "Industrial Area Phase II",
    duration: "10 Months",
    value: "₹3.2 Cr",
    images: [projectConstruction4, projectConstruction2],
    features: ["PEB Steel Structure", "Heavy-Duty Flooring", "Loading Docks", "Ventilation Systems", "Safety Compliance"],
  },
  {
    id: "hospital-building",
    title: "Multi-Specialty Hospital",
    category: "construction",
    description: "200-bed multi-specialty hospital with modern medical infrastructure.",
    fullDescription: "Constructed a state-of-the-art 200-bed hospital featuring 6 operation theatres, ICU with centralized monitoring, modular OT systems, medical gas pipeline, and HVAC with HEPA filtration for sterile environments.",
    location: "Health City, Sector 44",
    duration: "20 Months",
    value: "₹12 Cr",
    images: [projectConstruction5, projectConstruction6, projectConstruction1],
    features: ["Modular OT Systems", "Medical Gas Pipeline", "HEPA Filtration HVAC", "ICU Monitoring", "Fire & Safety Compliance"],
  },
  {
    id: "residential-township",
    title: "Residential Township Development",
    category: "construction",
    description: "150-unit gated township with clubhouse, parks, and commercial zone.",
    fullDescription: "A fully integrated gated township spanning 12 acres with 150 residential units, a grand clubhouse with pool and gym, landscaped parks, jogging tracks, commercial retail zone, and 24/7 security with CCTV surveillance.",
    location: "Sunrise Hills",
    duration: "24 Months",
    value: "₹45 Cr",
    images: [projectConstruction6, projectConstruction5, projectConstruction3],
    features: ["Gated Community", "Clubhouse & Pool", "Retail Zone", "24/7 CCTV Security", "Rainwater Harvesting"],
  },
  {
    id: "commercial-electrical",
    title: "Commercial Electrical Installation",
    category: "electrical",
    description: "Complete electrical infrastructure for a 10-story commercial tower.",
    fullDescription: "Designed and installed complete HT/LT electrical distribution system including 500KVA transformer, bus-bar trunking, intelligent lighting controls with BMS integration, and DG synchronization panels.",
    location: "Tech Park, Sector 62",
    duration: "6 Months",
    value: "₹85 Lakhs",
    images: [projectElectrical1, projectElectrical2],
    features: ["HT/LT Distribution", "Bus-bar Trunking", "BMS Integration", "DG Synchronization", "Energy Monitoring"],
  },
  {
    id: "smart-lighting",
    title: "Smart LED Lighting Project",
    category: "electrical",
    description: "Energy-efficient LED lighting upgrade across 200,000 sq ft retail space.",
    fullDescription: "Replaced conventional lighting with smart LED systems including motion sensors, daylight harvesting, DALI-controlled drivers, and centralized monitoring — achieving 60% energy savings.",
    location: "Metro Mall Complex",
    duration: "3 Months",
    value: "₹45 Lakhs",
    images: [projectElectrical2, projectElectrical1],
    features: ["DALI Controls", "Motion Sensors", "60% Energy Saving", "Daylight Harvesting", "Remote Monitoring"],
  },
  {
    id: "industrial-power",
    title: "Industrial Power Distribution",
    category: "electrical",
    description: "Complete HT/LT power distribution for manufacturing plant with backup systems.",
    fullDescription: "Engineered and installed a comprehensive power distribution network for a 100,000 sq ft manufacturing facility including 1000KVA transformer, MCC panels, VFD drives, power factor correction units, and 750KVA DG set with AMF panel.",
    location: "MIDC Industrial Zone",
    duration: "5 Months",
    value: "₹1.2 Cr",
    images: [projectElectrical3, projectElectrical1, projectElectrical4],
    features: ["1000KVA Transformer", "MCC Panels", "VFD Drives", "Power Factor Correction", "AMF Panel with DG"],
  },
  {
    id: "home-automation",
    title: "Smart Home Automation",
    category: "electrical",
    description: "Complete home automation with voice control, smart lighting, and security.",
    fullDescription: "Installed a fully integrated smart home system across a 5000 sq ft luxury villa — including KNX-based lighting control, motorized curtains, multi-room audio, video door phone, CCTV with mobile alerts, and voice assistant integration.",
    location: "Palm Meadows Villa",
    duration: "45 Days",
    value: "₹18 Lakhs",
    images: [projectElectrical4, projectElectrical3, projectElectrical2],
    features: ["KNX Lighting Control", "Motorized Curtains", "Multi-Room Audio", "CCTV with Alerts", "Voice Assistant"],
  },
  {
    id: "residential-solar",
    title: "Residential Solar Installation",
    category: "solar",
    description: "10 KW rooftop solar system for a residential complex with net metering.",
    fullDescription: "Installed a 10 KW on-grid rooftop solar system using monocrystalline Tier-1 panels with micro-inverters. Includes net metering setup, real-time generation monitoring app, and 25-year performance warranty.",
    location: "Sunshine Colony",
    duration: "15 Days",
    value: "₹6.5 Lakhs",
    images: [projectSolar1, projectSolar2],
    features: ["Monocrystalline Panels", "Micro-Inverters", "Net Metering", "Mobile Monitoring", "25-Year Warranty"],
  },
  {
    id: "solar-farm",
    title: "Ground-Mount Solar Farm",
    category: "solar",
    description: "500 KW ground-mounted solar power plant for industrial consumption.",
    fullDescription: "Developed a 500 KW captive solar power plant with seasonal tracking mounts, string inverters, SCADA monitoring, and automated cleaning systems. Generates 7.5 lakh units annually.",
    location: "Rajpur Industrial Belt",
    duration: "2 Months",
    value: "₹2.8 Cr",
    images: [projectSolar2, projectSolar1],
    features: ["Seasonal Tracking Mounts", "SCADA Monitoring", "Auto-Cleaning System", "7.5L Units/Year", "Captive Power Setup"],
  },
  {
    id: "commercial-rooftop-solar",
    title: "Commercial Rooftop Solar",
    category: "solar",
    description: "200 KW rooftop solar installation on factory building with battery storage.",
    fullDescription: "Designed and installed a 200 KW commercial rooftop solar system on a 40,000 sq ft factory roof using bifacial panels with dual-axis tracking. Includes 50 KWh lithium battery storage for peak shaving, SCADA monitoring, and automated panel washing system.",
    location: "Bhiwadi Industrial Area",
    duration: "45 Days",
    value: "₹1.1 Cr",
    images: [projectSolar3, projectSolar1, projectSolar4],
    features: ["Bifacial Panels", "Battery Storage 50KWh", "Dual-Axis Tracking", "Auto Panel Washing", "Peak Shaving"],
  },
  {
    id: "solar-carport",
    title: "Solar Carport Installation",
    category: "solar",
    description: "75 KW solar carport for corporate campus with EV charging integration.",
    fullDescription: "Built a modern solar carport structure covering 80 parking spaces at a corporate campus, generating 75 KW of clean energy. Integrated with 4 EV charging stations, LED parking lights, and rainwater collection system underneath.",
    location: "IT Park, Whitefield",
    duration: "30 Days",
    value: "₹52 Lakhs",
    images: [projectSolar4, projectSolar3, projectSolar2],
    features: ["80 Parking Spaces", "EV Charging Stations", "LED Parking Lights", "Rainwater Collection", "75 KW Generation"],
  },
  {
    id: "luxury-apartments",
    title: "Luxury Apartment Complex",
    category: "construction",
    description: "24-unit luxury apartment complex with premium amenities and parking.",
    fullDescription: "A premium 24-unit apartment complex featuring spacious 3BHK & 4BHK layouts, clubhouse, swimming pool, gymnasium, children's play area, and 2 levels of basement parking. Vastu-compliant design with RERA approval.",
    location: "Lakeview Enclave",
    duration: "18 Months",
    value: "₹8.5 Cr",
    images: [projectConstruction3, projectConstruction1, projectConstruction6],
    features: ["RERA Approved", "Vastu Compliant", "Clubhouse & Pool", "Basement Parking", "Earthquake Resistant"],
    beforeAfter: [{ before: beforeApartment, after: projectConstruction3, label: "Building Renovation" }],
  },
];
