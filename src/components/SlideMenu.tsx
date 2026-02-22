import { useState } from "react";
import { X, ChevronDown, Home, Info, Briefcase, FolderOpen, Star, MessageCircle, Building2, Zap, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

interface SlideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const SlideMenu = ({ isOpen, onClose }: SlideMenuProps) => {
  const [servicesOpen, setServicesOpen] = useState(false);

  const menuItems = [
    { label: "Home", icon: Home, path: "/" },
    { label: "About Us", icon: Info, path: "/about" },
  ];

  const serviceItems = [
    { label: "Construction Work", icon: Building2, path: "/services/construction" },
    { label: "Electrical Services", icon: Zap, path: "/services/electrical" },
    { label: "Solar Installation", icon: Sun, path: "/services/solar" },
  ];

  const bottomItems = [
    { label: "Projects", icon: FolderOpen, path: "/projects" },
    { label: "Reviews", icon: Star, path: "/#reviews" },
    { label: "Contact", icon: MessageCircle, path: "/contact" },
  ];

  const handleNavClick = (path: string) => {
    onClose();
    setServicesOpen(false);
    if (path.startsWith("/#")) {
      const el = document.getElementById(path.slice(2));
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 z-[70] w-[85%] max-w-sm bg-card border-r border-border overflow-y-auto"
          >
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center">
                  <span className="text-accent-foreground font-heading font-bold text-base">PS</span>
                </div>
                <span className="font-heading font-bold text-xl text-foreground">PowerStruct</span>
              </div>
              <button onClick={onClose} className="p-2 text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className="flex items-center gap-4 px-6 py-4 text-foreground hover:bg-muted/50 transition-colors"
                >
                  <item.icon className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-base">{item.label}</span>
                </Link>
              ))}

              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-between w-full px-6 py-4 text-foreground hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Briefcase className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-base">Services</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-muted/30"
                  >
                    {serviceItems.map((item) => (
                      <Link
                        key={item.label}
                        to={item.path}
                        onClick={() => handleNavClick(item.path)}
                        className="flex items-center gap-4 px-6 pl-14 py-3.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                      >
                        <item.icon className="w-4 h-4 text-accent" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {bottomItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className="flex items-center gap-4 px-6 py-4 text-foreground hover:bg-muted/50 transition-colors"
                >
                  <item.icon className="w-5 h-5 text-secondary" />
                  <span className="font-medium text-base">{item.label}</span>
                </Link>
              ))}
            </div>

            <div className="mx-6 mt-6 p-4 rounded-2xl bg-muted/50 border border-border/50">
              <p className="text-xs text-muted-foreground mb-3">Need a quick quote?</p>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 rounded-xl gold-gradient text-center font-heading font-semibold text-accent-foreground text-sm"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
};

export default SlideMenu;
