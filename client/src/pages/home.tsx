import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import HeroSection from "@/components/sections/hero-section";
import FullscreenVideo from "@/components/sections/fullscreen-video";
import ScrollVideo from "@/components/sections/scroll-video";
import FeaturesOverview from "@/components/sections/features-overview";
import InteractiveExperience from "@/components/sections/interactive-experience";
import CustomerTestimonials from "@/components/sections/customer-testimonials";
import TechSpecs from "@/components/sections/tech-specs";
import PricingSection from "@/components/sections/pricing-section";
import ImmersiveGallery from "@/components/sections/immersive-gallery";

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <main>
        <HeroSection />
        <FullscreenVideo />
        <ScrollVideo />
        <FeaturesOverview />
        <InteractiveExperience />
        <CustomerTestimonials />
        <TechSpecs />
        <PricingSection />
        <ImmersiveGallery />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
