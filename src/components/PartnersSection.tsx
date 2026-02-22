import partner1 from "@/assets/partner-1.jpg";
import partner2 from "@/assets/partner-2.jpg";
import partner3 from "@/assets/partner-3.jpg";
import partner4 from "@/assets/partner-4.jpg";
import partner5 from "@/assets/partner-5.jpg";
import partner6 from "@/assets/partner-6.jpg";

const partners = [
  { name: "BuildMax", logo: partner1 },
  { name: "VoltTech", logo: partner2 },
  { name: "SunPower", logo: partner3 },
  { name: "PrimeHomes", logo: partner4 },
  { name: "InfraBuild", logo: partner5 },
  { name: "EcoWatt", logo: partner6 },
];

const PartnersSection = () => {
  return (
    <section className="section-padding">
      <span className="text-[10px] uppercase tracking-widest text-accent font-semibold">Trusted Partners</span>
      <h2 className="font-heading font-extrabold text-2xl text-foreground mt-1 mb-6">
        Companies We Work With
      </h2>

      <div className="grid grid-cols-3 gap-3">
        {partners.map((p) => (
          <div
            key={p.name}
            className="glass-card p-4 flex items-center justify-center aspect-square"
          >
            <img
              src={p.logo}
              alt={p.name}
              className="w-full h-full object-contain rounded-lg opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PartnersSection;
