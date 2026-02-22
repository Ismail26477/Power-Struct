import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";

const ProjectsPreview = () => {
  const featured = projects.slice(0, 4);

  return (
    <section className="section-padding">
      <div className="flex items-end justify-between mb-6">
        <div>
          <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">Portfolio</span>
          <h2 className="font-heading font-extrabold text-3xl text-foreground mt-2">Our Projects</h2>
        </div>
        <Link to="/projects" className="text-secondary text-sm font-medium flex items-center gap-1">
          View All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {featured.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link to={`/projects/${project.id}`} className="block group">
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover group-active:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <span className="text-[10px] uppercase tracking-wider text-accent font-semibold">{project.category}</span>
                  <h3 className="font-heading font-bold text-sm text-foreground leading-tight mt-0.5">{project.title}</h3>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsPreview;
