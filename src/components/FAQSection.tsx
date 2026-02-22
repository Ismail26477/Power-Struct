import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What areas do you provide services in?",
    a: "We serve across Delhi NCR, Haryana, Rajasthan, and Uttar Pradesh. For large-scale projects, we also take up work in other states. Contact us with your location for confirmation.",
  },
  {
    q: "Do you provide free project estimates?",
    a: "Yes! We offer a completely free site visit and project estimate. Our team will assess your requirements, take measurements, and provide a detailed cost breakdown within 48 hours.",
  },
  {
    q: "What is the warranty on your work?",
    a: "We provide 1-year comprehensive workmanship warranty on all construction & electrical projects. Solar installations come with a 25-year performance warranty on panels and 10 years on inverters.",
  },
  {
    q: "Can you handle both residential and commercial projects?",
    a: "Absolutely. We have extensive experience in residential homes, villas, apartments, commercial offices, retail spaces, industrial warehouses, and institutional buildings like hospitals and schools.",
  },
  {
    q: "How do I get started with a solar installation?",
    a: "Simply contact us via WhatsApp or call. Our solar expert will visit your site, assess roof space and sun exposure, recommend the ideal system size, and handle everything from design to net metering approval.",
  },
  {
    q: "What payment terms do you offer?",
    a: "We follow a milestone-based payment structure — typically 30% advance, followed by stage-wise payments linked to project milestones. For solar projects, we also assist with financing and subsidy applications.",
  },
];

const FAQSection = () => {
  return (
    <section className="section-padding">
      <span className="text-[10px] uppercase tracking-widest text-accent font-semibold">FAQ</span>
      <h2 className="font-heading font-extrabold text-2xl text-foreground mt-1 mb-6">
        Frequently Asked Questions
      </h2>

      <Accordion type="single" collapsible className="space-y-2">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="glass-card px-4 border-none">
            <AccordionTrigger className="text-sm font-heading font-semibold text-foreground hover:no-underline py-4">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

export default FAQSection;
