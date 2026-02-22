import { Building2, Zap, Sun, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const serviceCards = [
  {
    icon: Building2,
    title: "Construction Work",
    description: "Residential & commercial construction with premium quality materials and expert craftsmanship.",
    slug: "construction",
    accent: "from-primary to-secondary",
  },
  {
    icon: Zap,
    title: "Electrical Services",
    description: "Complete electrical solutions from wiring to automation with certified professionals.",
    slug: "electrical",
    accent: "from-secondary to-[hsl(200,70%,55%)]",
  },
  {
    icon: Sun,
    title: "Solar Installation",
    description: "Go green with rooftop & ground-mount solar systems. Save up to 80% on electricity bills.",
    slug: "solar",
    accent: "from-accent to-[hsl(38,70%,50%)]",
  },
];

const ServiceCards = () => {
  return (
    <section className="section-padding">
      <div className="mb-8">
        <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">What We Do</span>
        <h2 className="font-heading font-extrabold text-3xl text-foreground mt-2 leading-tight">
          Our Core<br />Services
        </h2>
      </div>

      <div className="space-y-4">
        {serviceCards.map((card, i) => (
          <motion.div
            key={card.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              to={`/services/${card.slug}`}
              className="block glass-card p-5 group active:scale-[0.98] transition-transform"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.accent} flex items-center justify-center flex-shrink-0`}>
                  <card.icon className="w-6 h-6 text-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-heading font-bold text-lg text-foreground">{card.title}</h3>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServiceCards;
