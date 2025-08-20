import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const HeroSection = () => {
  const { scrollY } = useScrollAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 50,
        y: (e.clientY - window.innerHeight / 2) / 50
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden"
    >
      {/* Floating 3D background elements */}
      <div className="absolute inset-0 spatial-depth">
        <motion.div 
          className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20"
          animate={{
            y: [0, -20, 0],
            x: mousePosition.x,
            rotateZ: scrollY * 0.1
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-40 right-20 w-32 h-32 bg-gradient-to-r from-pink-500 to-red-500 rounded-full opacity-15"
          animate={{
            y: [0, -30, 0],
            x: mousePosition.x * 0.5,
            rotateZ: -scrollY * 0.05
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full opacity-25"
          animate={{
            y: [0, -15, 0],
            x: mousePosition.x * 1.5,
            rotateZ: scrollY * 0.08
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 4 }}
        />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.h1 
          className="text-6xl md:text-8xl font-bold mb-6 text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          data-testid="hero-title"
        >
          Apple Vision Pro
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-gray-300 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          data-testid="hero-subtitle"
        >
          Welcome to the era of spatial computing.
        </motion.p>
        
        {/* 3D Product Showcase */}
        <motion.div 
          className="relative mx-auto w-96 h-96 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        >
          <motion.img 
            src="https://images.unsplash.com/photo-1617802690992-15d93263d3a9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800" 
            alt="Apple Vision Pro 3D render" 
            className="w-full h-full object-contain rounded-3xl filter drop-shadow-2xl"
            animate={{
              y: [0, -20, 0],
              rotateX: mousePosition.y * 0.1,
              rotateY: mousePosition.x * 0.1
            }}
            transition={{ 
              y: { duration: 6, repeat: Infinity },
              rotateX: { duration: 0.3 },
              rotateY: { duration: 0.3 }
            }}
            style={{
              transformStyle: 'preserve-3d',
              boxShadow: '0 0 40px rgba(59, 130, 246, 0.6)'
            }}
            data-testid="hero-product-image"
          />
          
          {/* Interactive hotspots */}
          <motion.div 
            className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-500 rounded-full cursor-pointer"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            data-testid="hotspot-eye-tracking"
          />
          <motion.div 
            className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-green-500 rounded-full cursor-pointer"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            data-testid="hotspot-hand-tracking"
          />
        </motion.div>

        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <p className="text-lg text-gray-300" data-testid="text-starting-at">Starting at</p>
          <p className="text-4xl font-bold text-white" data-testid="text-price-inr">₹2,90,000</p>
          <p className="text-sm text-gray-400" data-testid="text-price-note">*Converted from USD pricing</p>
        </motion.div>

        <motion.div 
          className="mt-8 space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <motion.button 
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-colors transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-preorder-now"
          >
            Pre-order Now
          </motion.button>
          <motion.button 
            className="w-full md:w-auto border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-full font-medium transition-all"
            whileHover={{ scale: 1.05, backgroundColor: 'rgb(37 99 235)', color: 'white' }}
            whileTap={{ scale: 0.95 }}
            data-testid="button-learn-more"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
