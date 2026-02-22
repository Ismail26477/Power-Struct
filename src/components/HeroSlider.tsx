import { useState, useEffect, useCallback } from "react";
import { ChevronRight, MessageCircle } from "lucide-react";
import heroConstruction from "@/assets/hero-construction.jpg";
import heroElectrical from "@/assets/hero-electrical.jpg";
import heroSolar from "@/assets/hero-solar.jpg";
import heroBuilding from "@/assets/hero-building.jpg";
import heroTeam from "@/assets/hero-team.jpg";

const slides = [
  { image: heroConstruction, heading: "Building Smart\nEnergy Solutions", sub: "Construction • Electrical • Solar" },
  { image: heroElectrical, heading: "Powering Your\nWorld Safely", sub: "Expert Electrical Solutions" },
  { image: heroSolar, heading: "Harness The\nPower of Sun", sub: "Premium Solar Installations" },
  { image: heroBuilding, heading: "Precision\nEngineering", sub: "Modern Architecture & Design" },
  { image: heroTeam, heading: "Trusted By\n500+ Clients", sub: "15+ Years of Excellence" },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, 4500);
    return () => clearInterval(timer);
  }, [goNext]);

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "80vh" }}>
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(${(i - current) * 100}%)`,
            zIndex: i === current ? 1 : 0,
          }}
        >
          <img
            src={slide.image}
            alt={slide.heading}
            className="w-full h-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
      ))}

      <div className="absolute bottom-0 left-0 right-0 z-10 px-5 pb-8">
        <h1 className="font-heading font-extrabold text-4xl leading-tight text-foreground whitespace-pre-line mb-2">
          {slides[current].heading}
        </h1>
        <p className="text-muted-foreground text-base mb-6">{slides[current].sub}</p>

        <div className="flex gap-3">
          <a
            href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl gold-gradient font-heading font-semibold text-accent-foreground text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Get Free Quote
          </a>
          <a
            href="tel:+919876543210"
            className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-secondary/40 bg-secondary/10 text-secondary font-heading font-semibold text-sm"
          >
            Call Now
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex gap-2 mt-5 justify-center">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-accent" : "w-4 bg-muted-foreground/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
