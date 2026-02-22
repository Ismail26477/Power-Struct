import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="px-5 py-10">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center">
            <span className="text-accent-foreground font-heading font-bold text-base">PS</span>
          </div>
          <span className="font-heading font-bold text-xl text-foreground">PowerStruct</span>
        </div>

        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          Your trusted partner for Construction, Electrical & Solar solutions. Building smart energy infrastructure since 2009.
        </p>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <h4 className="font-heading font-semibold text-sm text-foreground mb-3">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Projects", path: "/projects" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm text-foreground mb-3">Services</h4>
            <div className="space-y-2">
              {[
                { label: "Construction", path: "/services/construction" },
                { label: "Electrical", path: "/services/electrical" },
                { label: "Solar", path: "/services/solar" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-8">
          <a href="tel:+919876543210" className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="w-4 h-4 text-secondary" /> +91 98765 43210
          </a>
          <a href="https://wa.me/919876543210" className="flex items-center gap-3 text-sm text-muted-foreground">
            <MessageCircle className="w-4 h-4 text-accent" /> WhatsApp Chat
          </a>
          <a href="mailto:info@powerstruct.com" className="flex items-center gap-3 text-sm text-muted-foreground">
            <Mail className="w-4 h-4 text-secondary" /> info@powerstruct.com
          </a>
          <div className="flex items-start gap-3 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-secondary mt-0.5" />
            <span>123 Industrial Area, Sector 5, New Delhi - 110001</span>
          </div>
        </div>

        <div className="pt-6 border-t border-border/50 text-center">
          <p className="text-xs text-muted-foreground">© 2025 PowerStruct. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
