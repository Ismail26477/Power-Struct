import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import StatsCounter from "@/components/StatsCounter";
import { motion } from "framer-motion";
import { Shield, Clock, Award, Users, Target, Heart } from "lucide-react";
import heroTeam from "@/assets/hero-team.jpg";

const values = [
  { icon: Shield, title: "Quality First", desc: "We never compromise on materials or workmanship. Every project meets the highest industry standards." },
  { icon: Clock, title: "Timely Delivery", desc: "We respect your time and money. Our project management ensures on-schedule completion." },
  { icon: Target, title: "Innovation", desc: "We embrace the latest technologies and sustainable practices in every project." },
  { icon: Heart, title: "Client Focus", desc: "Your satisfaction is our priority. We maintain transparent communication throughout." },
  { icon: Award, title: "Certified Experts", desc: "Our team holds relevant certifications and undergoes regular skill upgrades." },
  { icon: Users, title: "Teamwork", desc: "Engineers, architects, and skilled workers collaborate seamlessly for best results." },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-[56px]">
        <div className="relative h-[40vh]">
          <img src={heroTeam} alt="Our Team" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 px-5 pb-6">
            <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">About Us</span>
            <h1 className="font-heading font-extrabold text-4xl text-foreground mt-1">Our Story</h1>
          </div>
        </div>

        <section className="section-padding">
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            Founded in 2009, <strong className="text-foreground">PowerStruct</strong> has grown from a small construction firm to a full-service construction, electrical, and solar solutions company serving clients across India.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            With over 15 years of experience and 500+ successfully delivered projects, we combine traditional craftsmanship with modern technology to deliver structures that stand the test of time.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Our team of 50+ skilled professionals — including civil engineers, architects, licensed electricians, and solar energy specialists — work together to bring your vision to life, on time and within budget.
          </p>
        </section>

        <StatsCounter />

        <section className="section-padding bg-card/50">
          <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">Our Values</span>
          <h2 className="font-heading font-extrabold text-3xl text-foreground mt-2 mb-6">What Drives Us</h2>

          <div className="space-y-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-4 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl blue-gradient flex items-center justify-center flex-shrink-0">
                  <v.icon className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-foreground">{v.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section-padding">
          <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">Certifications</span>
          <h2 className="font-heading font-extrabold text-3xl text-foreground mt-2 mb-6">Licensed & Certified</h2>
          <div className="grid grid-cols-2 gap-3">
            {["ISO 9001:2015", "MSME Registered", "GST Certified", "MNRE Approved", "Electrical License", "Safety Certified"].map((cert) => (
              <div key={cert} className="glass-card p-4 text-center">
                <p className="font-heading font-semibold text-sm text-foreground">{cert}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default AboutPage;
