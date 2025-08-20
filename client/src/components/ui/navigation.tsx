import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      isScrolled ? "glass-morphism backdrop-blur-xl" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="text-2xl font-bold" data-testid="logo">
              🍎
            </div>
            <div className="hidden md:flex space-x-6">
              <button 
                onClick={() => scrollToSection('overview')}
                className="text-sm font-medium hover:text-blue-400 transition-colors"
                data-testid="nav-overview"
              >
                Overview
              </button>
              <button 
                onClick={() => scrollToSection('tech-specs')}
                className="text-sm font-medium hover:text-blue-400 transition-colors"
                data-testid="nav-tech-specs"
              >
                Tech Specs
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className="text-sm font-medium hover:text-blue-400 transition-colors"
                data-testid="nav-experience"
              >
                Experience
              </button>
              <button 
                onClick={() => scrollToSection('pricing')}
                className="text-sm font-medium hover:text-blue-400 transition-colors"
                data-testid="nav-pricing"
              >
                Pricing
              </button>
            </div>
          </div>
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors"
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
