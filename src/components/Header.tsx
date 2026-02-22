import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Link } from "react-router-dom";
import SlideMenu from "./SlideMenu";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border/50" style={{ height: "56px" }}>
        <div className="flex items-center justify-between h-full px-4">
          <button
            onClick={() => setMenuOpen(true)}
            className="p-2 -ml-2 text-foreground"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
              <span className="text-accent-foreground font-heading font-bold text-sm">PS</span>
            </div>
            <span className="font-heading font-bold text-lg text-foreground tracking-tight">
              PowerStruct
            </span>
          </Link>

          <a
            href="tel:+919876543210"
            className="p-2 -mr-2 rounded-full bg-accent/20 text-accent"
            aria-label="Call us"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      </header>

      <SlideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Header;
