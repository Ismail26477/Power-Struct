import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Clock, Award, Users } from "lucide-react";

const features = [
  { icon: Shield, title: "Quality Assured", desc: "ISI-certified materials and strict quality control at every stage" },
  { icon: Clock, title: "On-Time Delivery", desc: "We commit to deadlines and deliver on schedule, every time" },
  { icon: Award, title: "15+ Years Expertise", desc: "Trusted by 500+ clients with proven track record of excellence" },
  { icon: Users, title: "Expert Team", desc: "50+ skilled professionals trained in latest technologies" },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-card/50">
      <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">Why Us</span>
      <h2 className="font-heading font-extrabold text-3xl text-foreground mt-2 mb-2">
        Why Choose<br />PowerStruct?
      </h2>
      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
        We don't just build structures — we build trust. Here's what sets us apart from the rest.
      </p>

      <div className="space-y-3 mb-8">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-4 glass-card p-4"
          >
            <div className="w-10 h-10 rounded-xl blue-gradient flex items-center justify-center flex-shrink-0">
              <f.icon className="w-5 h-5 text-foreground" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-foreground">{f.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <Link
        to="/about"
        className="block w-full py-3.5 rounded-xl border border-secondary/40 bg-secondary/10 text-center font-heading font-semibold text-secondary text-sm"
      >
        Learn More About Us
      </Link>
    </section>
  );
};

export default WhyChooseUs;
