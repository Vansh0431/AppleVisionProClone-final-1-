import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      setScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate dynamic sizing based on scroll
  const getNavSize = () => {
    if (scrollY < 50) {
      return {
        width: 'min-w-[600px]',
        padding: 'px-8 py-2',
        spacing: 'space-x-6',
        buttonPadding: 'px-6 py-2'
      };
    }
    return {
      width: 'min-w-[800px]',
      padding: 'px-12 py-4',
      spacing: 'space-x-10',
      buttonPadding: 'px-8 py-3'
    };
  };

  const navSize = getNavSize();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={cn(
      "fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 rounded-full w-auto",
      navSize.width,
      isScrolled ? "glass-morphism backdrop-blur-xl bg-white/10 shadow-2xl" : "bg-white/5 backdrop-blur-sm"
    )}>
      <div className={navSize.padding}>
        <div className="flex items-center justify-between">
          <div className={`flex items-center ${navSize.spacing}`}>
            <div className="text-2xl font-bold" data-testid="logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
            </div>
            <div className={`hidden md:flex ${navSize.spacing}`}>
              <button 
                onClick={() => scrollToSection('overview')}
                className="text-sm font-semibold text-white/90 hover:text-white transition-all duration-300 px-3 py-2 rounded-lg hover:bg-white/10"
                data-testid="nav-overview"
              >
                Overview
              </button>
              <button 
                onClick={() => scrollToSection('tech-specs')}
                className="text-sm font-semibold text-white/90 hover:text-white transition-all duration-300 px-3 py-2 rounded-lg hover:bg-white/10"
                data-testid="nav-tech-specs"
              >
                Tech Specs
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className="text-sm font-semibold text-white/90 hover:text-white transition-all duration-300 px-3 py-2 rounded-lg hover:bg-white/10"
                data-testid="nav-experience"
              >
                Experience
              </button>
              <button 
                onClick={() => scrollToSection('pricing')}
                className="text-sm font-semibold text-white/90 hover:text-white transition-all duration-300 px-3 py-2 rounded-lg hover:bg-white/10"
                data-testid="nav-pricing"
              >
                Pricing
              </button>
            </div>
          </div>
          <button 
            className={`bg-blue-600 hover:bg-blue-700 text-white ${navSize.buttonPadding} rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-xl transform hover:scale-105`}
            data-testid="button-buy-now"
          >
            Buy Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
