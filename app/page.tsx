import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ShopperFeaturesSection from "@/components/ShopperFeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CategoryShowcase from "@/components/CategoryShowcase";
import OwnerSection from "@/components/OwnerSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <ShopperFeaturesSection />
        <HowItWorksSection />
        <CategoryShowcase />
        <OwnerSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
