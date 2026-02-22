import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { projects, type ProjectCategory } from "@/data/projects";
import { motion, AnimatePresence } from "framer-motion";

const tabs: { label: string; value: ProjectCategory }[] = [
  { label: "All", value: "all" },
  { label: "Construction", value: "construction" },
  { label: "Electrical", value: "electrical" },
  { label: "Solar", value: "solar" },
];

const ProjectsPage = () => {
  const [activeTab, setActiveTab] = useState<ProjectCategory>("all");

  const filtered = activeTab === "all" ? projects : projects.filter((p) => p.category === activeTab);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-[56px]">
        <div className="section-padding pb-4">
          <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">Portfolio</span>
          <h1 className="font-heading font-extrabold text-4xl text-foreground mt-2 mb-6">Our Projects</h1>

          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-4 py-2 rounded-full text-sm font-heading font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.value
                    ? "gold-gradient text-accent-foreground"
                    : "bg-muted/50 text-muted-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-2 gap-3"
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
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
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ProjectsPage;
