import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";
import TreatmentsSection from "@/components/home/TreatmentsSection";
import ProductsSection from "@/components/home/ProductsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import DoshaSection from "@/components/home/DoshaSection";
import CTASection from "@/components/home/CTASection";
import StatsSection from "@/components/home/StatsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <AboutSection />
      <DoshaSection />
      <TreatmentsSection />
      <ProductsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
