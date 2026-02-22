import { useState } from "react";
import { Phone, MessageCircle, Send, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(`Enquiry from Website\n\nName: ${form.name}\nPhone: ${form.phone}\nMessage: ${form.message}`)}`, "_blank");
  };

  return (
    <section className="section-padding" id="contact">
      <span className="text-accent font-heading font-semibold text-xs uppercase tracking-[0.2em]">Get In Touch</span>
      <h2 className="font-heading font-extrabold text-3xl text-foreground mt-2 mb-6">Contact Us</h2>

      <div className="flex gap-3 mb-6">
        <a
          href="tel:+919876543210"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-secondary/10 border border-secondary/30 text-secondary font-heading font-semibold text-sm"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
        <a
          href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20your%20services"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl gold-gradient font-heading font-semibold text-accent-foreground text-sm"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-5 space-y-4 mb-6"
      >
        <h3 className="font-heading font-bold text-lg text-foreground">Send Enquiry</h3>
        <input
          type="text"
          placeholder="Your Name"
          required
          maxLength={100}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-secondary transition-colors"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          required
          maxLength={15}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-secondary transition-colors"
        />
        <textarea
          placeholder="Your Message"
          rows={3}
          required
          maxLength={500}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
        />
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl gold-gradient font-heading font-semibold text-accent-foreground text-sm active:scale-[0.98] transition-transform"
        >
          <Send className="w-4 h-4" />
          Send via WhatsApp
        </button>
      </motion.form>

      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="p-4 flex items-center gap-3 border-b border-border/50">
          <MapPin className="w-5 h-5 text-accent" />
          <div>
            <p className="font-heading font-semibold text-sm text-foreground">Our Office</p>
            <p className="text-xs text-muted-foreground">123 Industrial Area, Sector 5, New Delhi</p>
          </div>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.3899898068893!2d77.20659831508098!3d28.56141698244098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce26f903969b7%3A0x3ceec44fae2c92c3!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin"
          width="100%"
          height="200"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Office Location"
        />
      </div>
    </section>
  );
};

export default ContactSection;
