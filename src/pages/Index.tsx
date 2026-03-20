import HeroCarousel from "@/components/HeroCarousel";
import Marquee from "@/components/Marquee";
import FeaturesSection from "@/components/FeaturesSection";
import FabricsPreview from "@/components/FabricsPreview";
import ImageShowcase from "@/components/ImageShowcase";
import AboutPreview from "@/components/AboutPreview";
import ContactCTA from "@/components/ContactCTA";

const Index = () => {
  return (
    <>
      <HeroCarousel />
      <Marquee />
      <FeaturesSection />
      <FabricsPreview />
      <ImageShowcase />
      <AboutPreview />
      <ContactCTA />
    </>
  );
};

export default Index;
