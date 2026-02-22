import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";

const CTABanner = () => {
  return (
    <section className="px-5 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl p-6 blue-gradient"
      >
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-accent/10 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-accent/10 translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative">
          <h3 className="font-heading font-extrabold text-2xl text-foreground mb-2">
            Ready to Start Your Project?
          </h3>
          <p className="text-sm text-foreground/70 mb-5 leading-relaxed">
            Get a free consultation and detailed quotation for your construction, electrical, or solar project.
          </p>
          <a
            href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20your%20services.%20Please%20share%20a%20quotation."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-3 px-6 rounded-xl gold-gradient font-heading font-semibold text-accent-foreground text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Get Free Quote
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTABanner;
