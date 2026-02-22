import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import ServiceCards from "@/components/ServiceCards";
import StatsCounter from "@/components/StatsCounter";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProjectsPreview from "@/components/ProjectsPreview";
import ReviewCarousel from "@/components/ReviewCarousel";
import PartnersSection from "@/components/PartnersSection";
import FAQSection from "@/components/FAQSection";
import CTABanner from "@/components/CTABanner";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-[56px]">
        <HeroSlider />
        <StatsCounter />
        <ServiceCards />
        <WhyChooseUs />
        <ProjectsPreview />
        <ReviewCarousel />
        <PartnersSection />
        <FAQSection />
        <CTABanner />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
