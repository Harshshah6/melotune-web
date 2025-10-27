import Footer from "@/components/footer";
import ExperienceSection from "@/components/sections/experience-section";
import FeaturesSection from "@/components/sections/features-section";
import FAQSection from "@/components/sections/frequently-asked-questions-section";
import HeroSection from "@/components/sections/hero-section";
import Toolbar from "@/components/toolbar";
import ScrollProgress from "@/components/ui/scroll-progress";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <ScrollProgress className="top-0" />
      <Toolbar />
      <HeroSection />
      <div className="mt-10" />
      <ExperienceSection />
      <div className="mt-20" />
      <FeaturesSection />
      <div className="mt-20" />
      <FAQSection />
      <div className="mt-20" />
      <Footer />
    </div>
  );
}
