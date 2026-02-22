import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { projects } from "@/data/projects";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Clock, IndianRupee, CheckCircle, ChevronLeft, ChevronRight, X, MessageCircle, Phone } from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Project not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-[56px]">
        {/* Image gallery */}
        <div className="relative w-full" style={{ height: "45vh" }}>
          <div className="absolute inset-0 overflow-hidden">
            {project.images.map((img, i) => (
              <div
                key={i}
                className="absolute inset-0 transition-transform duration-500 ease-in-out cursor-pointer"
                style={{ transform: `translateX(${(i - currentImage) * 100}%)` }}
                onClick={() => setLightboxOpen(true)}
              >
                <img src={img} alt={`${project.title} - ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          
          {project.images.length > 1 && (
            <>
              <button
                onClick={() => setCurrentImage((p) => (p - 1 + project.images.length) % project.images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-background/60 flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4 text-foreground" />
              </button>
              <button
                onClick={() => setCurrentImage((p) => (p + 1) % project.images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-background/60 flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4 text-foreground" />
              </button>
            </>
          )}
          
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
            {project.images.map((_, i) => (
              <button key={i} onClick={() => setCurrentImage(i)} className={`w-2 h-2 rounded-full ${i === currentImage ? "bg-accent" : "bg-foreground/30"}`} />
            ))}
          </div>

          <Link to="/projects" className="absolute top-4 left-4 z-10 flex items-center gap-1 text-xs text-foreground/80 bg-background/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <ArrowLeft className="w-3 h-3" /> Back
          </Link>
        </div>

        <section className="section-padding">
          <span className="text-[10px] uppercase tracking-wider text-accent font-semibold">{project.category}</span>
          <h1 className="font-heading font-extrabold text-3xl text-foreground mt-1 mb-4">{project.title}</h1>

          <div className="flex flex-wrap gap-3 mb-6">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 text-secondary" /> {project.location}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5 text-secondary" /> {project.duration}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <IndianRupee className="w-3.5 h-3.5 text-secondary" /> {project.value}
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-6">{project.fullDescription}</p>

          {project.beforeAfter && project.beforeAfter.length > 0 && (
            <div className="mb-8">
              <h2 className="font-heading font-bold text-xl text-foreground mb-4">Before & After</h2>
              {project.beforeAfter.map((ba, i) => (
                <BeforeAfterSlider key={i} before={ba.before} after={ba.after} label={ba.label} />
              ))}
            </div>
          )}

          <h2 className="font-heading font-bold text-xl text-foreground mb-4">Key Features</h2>
          <div className="space-y-2 mb-8">
            {project.features.map((f) => (
              <div key={f} className="flex items-center gap-3 glass-card p-3">
                <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-sm text-foreground">{f}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <a
              href="tel:+919876543210"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-secondary/10 border border-secondary/30 text-secondary font-heading font-semibold text-sm"
            >
              <Phone className="w-4 h-4" /> Call
            </a>
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hi, I saw your project "${project.title}" and I'm interested in similar work.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl gold-gradient font-heading font-semibold text-accent-foreground text-sm"
            >
              <MessageCircle className="w-4 h-4" /> Enquire
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 flex items-center justify-center"
            onClick={() => setLightboxOpen(false)}
          >
            <button className="absolute top-4 right-4 z-10 text-foreground" onClick={() => setLightboxOpen(false)}>
              <X className="w-6 h-6" />
            </button>
            <img
              src={project.images[currentImage]}
              alt={project.title}
              className="max-w-full max-h-full object-contain p-4"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectDetail;
