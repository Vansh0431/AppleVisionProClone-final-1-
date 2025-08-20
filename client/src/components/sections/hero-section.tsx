import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const HeroSection = () => {
  const { scrollY } = useScrollAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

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

  useEffect(() => {
    // Auto-play astronaut video when component mounts
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setIsVideoLoaded(true);
      }).catch(console.log);
    }
  }, []);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden"
    >
      {/* Advanced 3D Space Background with Astronaut Video */}
      <div className="absolute inset-0 spatial-depth">
        {/* Astronaut Video Background */}
        <motion.div 
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: isVideoLoaded ? 0.3 : 0 }}
          transition={{ duration: 2 }}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
          >
            <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4a5bcebe5fea8fd1b7c1d1c36&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>

        {/* Advanced Floating 3D Elements - Moved away from main image */}
        <motion.div 
          className="absolute top-20 left-20 w-24 h-24 rounded-full opacity-20 animate-matrix"
          style={{
            background: 'conic-gradient(from 180deg at 50% 50%, #3b82f6, #8b5cf6, #ec4899, #3b82f6)',
            filter: 'blur(1px)'
          }}
          animate={{
            y: [0, -40, 0],
            x: mousePosition.x * 2,
            rotateZ: scrollY * 0.2,
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-40 right-32 w-32 h-32 rounded-full opacity-15 animate-float3d"
          style={{
            background: 'radial-gradient(circle, #ff6b6b, #4ecdc4, #45b7d1)',
            filter: 'blur(2px)'
          }}
          animate={{
            y: [0, -60, 0],
            x: mousePosition.x * 0.8,
            rotateY: scrollY * 0.15,
            scale: [1, 0.8, 1.1, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full opacity-40"
          style={{
            background: 'linear-gradient(45deg, #667eea, #764ba2)',
            filter: 'blur(0.5px)'
          }}
          animate={{
            y: [0, -25, 0],
            x: mousePosition.x * 1.8,
            rotateX: scrollY * 0.12,
            scale: [1, 1.3, 0.9, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 4 }}
        />
        
        {/* Additional Space Elements */}
        <motion.div 
          className="absolute top-1/2 left-1/3 w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-35"
          animate={{
            y: [0, -35, 0],
            x: mousePosition.y * 0.6,
            rotateZ: -scrollY * 0.1,
            scale: [1, 1.4, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        />
        <motion.div 
          className="absolute bottom-1/3 left-1/4 w-20 h-20 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-25"
          animate={{
            y: [0, -20, 0],
            x: mousePosition.x * -0.4,
            rotateY: scrollY * 0.08,
            scale: [1, 0.7, 1.2, 1]
          }}
          transition={{ duration: 14, repeat: Infinity, delay: 3 }}
        />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.h1 
          className="text-6xl md:text-8xl font-black mb-6 text-white tracking-tight"
          style={{
            fontFamily: 'SF Pro Display, -apple-system, system-ui, sans-serif',
            background: 'linear-gradient(135deg, #ffffff 0%, #e2e8f0 50%, #ffffff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 60px rgba(255,255,255,0.5)'
          }}
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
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
        
        {/* Advanced 3D Product Showcase */}
        <motion.div 
          className="relative mx-auto w-96 h-96 mb-8 expert-3d"
          initial={{ opacity: 0, scale: 0.8, rotateY: -180 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 2, delay: 0.4, ease: "easeOut" }}
        >
          <motion.img 
            src="https://images.unsplash.com/photo-1617802690992-15d93263d3a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1000" 
            alt="Apple Vision Pro 3D render" 
            className="w-full h-full object-contain rounded-3xl filter drop-shadow-2xl relative z-20"
            animate={{
              y: [0, -30, 0],
              rotateX: mousePosition.y * 0.2,
              rotateY: mousePosition.x * 0.2,
              rotateZ: [0, 5, -5, 0]
            }}
            transition={{ 
              y: { duration: 8, repeat: Infinity },
              rotateX: { duration: 0.2 },
              rotateY: { duration: 0.2 },
              rotateZ: { duration: 10, repeat: Infinity }
            }}
            style={{
              transformStyle: 'preserve-3d',
              boxShadow: '0 0 80px rgba(59, 130, 246, 0.8), 0 0 160px rgba(147, 51, 234, 0.4)',
              filter: 'brightness(1.1) contrast(1.1) saturate(1.2)'
            }}
            data-testid="hero-product-image"
          />
          
          {/* Advanced Interactive Hotspots */}
          <motion.div 
            className="absolute top-1/4 left-1/4 w-6 h-6 rounded-full cursor-pointer flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, #3b82f6, #1d4ed8)',
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)'
            }}
            animate={{ 
              scale: [1, 1.5, 1],
              rotate: [0, 360],
              boxShadow: ['0 0 20px rgba(59, 130, 246, 0.8)', '0 0 40px rgba(59, 130, 246, 1)', '0 0 20px rgba(59, 130, 246, 0.8)']
            }}
            transition={{ duration: 3, repeat: Infinity }}
            data-testid="hotspot-eye-tracking"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </motion.div>
          <motion.div 
            className="absolute bottom-1/3 right-1/3 w-6 h-6 rounded-full cursor-pointer flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, #10b981, #059669)',
              boxShadow: '0 0 20px rgba(16, 185, 129, 0.8)'
            }}
            animate={{ 
              scale: [1, 1.5, 1],
              rotate: [0, -360],
              boxShadow: ['0 0 20px rgba(16, 185, 129, 0.8)', '0 0 40px rgba(16, 185, 129, 1)', '0 0 20px rgba(16, 185, 129, 0.8)']
            }}
            transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            data-testid="hotspot-hand-tracking"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </motion.div>
          <motion.div 
            className="absolute top-1/2 right-1/4 w-6 h-6 rounded-full cursor-pointer flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, #8b5cf6, #7c3aed)',
              boxShadow: '0 0 20px rgba(139, 92, 246, 0.8)'
            }}
            animate={{ 
              scale: [1, 1.5, 1],
              rotate: [0, 180, 360],
              boxShadow: ['0 0 20px rgba(139, 92, 246, 0.8)', '0 0 40px rgba(139, 92, 246, 1)', '0 0 20px rgba(139, 92, 246, 0.8)']
            }}
            transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            data-testid="hotspot-spatial-audio"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </motion.div>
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

        {/* Scroll indicator matching video section */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <div className="glass-morphism rounded-full px-6 py-3 border border-white/20">
            <p className="text-white text-sm font-medium" data-testid="hero-scroll-text">
              Scroll to explore
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
