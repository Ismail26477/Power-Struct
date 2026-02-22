import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";
import { ChevronRight, CheckCircle, MessageCircle, Phone, ArrowLeft } from "lucide-react";

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Service not found</p>
      </div>
    );
  }

  const relatedProjects = projects.filter((p) => p.category === slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-[56px]">
        <div className="relative h-[45vh]">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 px-5 pb-6">
            <Link to="/" className="inline-flex items-center gap-1 text-xs text-muted-foreground mb-3">
              <ArrowLeft className="w-3 h-3" /> Back to Home
            </Link>
            <div className="text-4xl mb-2">{service.icon}</div>
            <h1 className="font-heading font-extrabold text-4xl text-foreground leading-tight">{service.title}</h1>
            <p className="text-accent font-heading font-semibold text-sm mt-1">{service.tagline}</p>
          </div>
        </div>

        <section className="section-padding">
          <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
        </section>

        <section className="section-padding bg-card/50">
          <h2 className="font-heading font-extrabold text-2xl text-foreground mb-5">What We Offer</h2>
          <div className="space-y-3">
            {service.features.map((f, i) => (
              <motion.div
                key={f}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 glass-card p-4"
              >
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-sm text-foreground font-medium">{f}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-padding">
          <h2 className="font-heading font-extrabold text-2xl text-foreground mb-5">Why Choose Us</h2>
          <div className="space-y-2">
            {service.benefits.map((b) => (
              <div key={b} className="flex items-start gap-3 py-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{b}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-padding bg-card/50">
          <h2 className="font-heading font-extrabold text-2xl text-foreground mb-5">Our Process</h2>
          <div className="space-y-4">
            {service.process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-bold text-sm text-accent-foreground">{p.step}</span>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-foreground">{p.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="section-padding">
            <h2 className="font-heading font-extrabold text-2xl text-foreground mb-5">Related Projects</h2>
            <div className="space-y-3">
              {relatedProjects.map((project) => (
                <Link key={project.id} to={`/projects/${project.id}`} className="block glass-card overflow-hidden group">
                  <div className="flex">
                    <img src={project.images[0]} alt={project.title} className="w-24 h-24 object-cover" />
                    <div className="p-3 flex-1">
                      <span className="text-[10px] uppercase tracking-wider text-accent font-semibold">{project.category}</span>
                      <h3 className="font-heading font-bold text-sm text-foreground mt-0.5">{project.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{project.description}</p>
                    </div>
                    <div className="flex items-center pr-3">
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="px-5 pb-8">
          <div className="flex gap-3">
            <a
              href="tel:+919876543210"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-secondary/10 border border-secondary/30 text-secondary font-heading font-semibold text-sm"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hi, I'm interested in your ${service.title}. Please share details.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl gold-gradient font-heading font-semibold text-accent-foreground text-sm"
            >
              <MessageCircle className="w-4 h-4" /> Enquire Now
            </a>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServicePage;
