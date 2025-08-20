import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const FullscreenVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setIsLoaded(true);
      }).catch(console.log);
    }
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black mt-20 mb-20">
      {/* Full screen Apple Vision Pro working video */}
      <motion.div 
        className="absolute inset-0 z-10"
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        viewport={{ once: true }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
          data-testid="fullscreen-vision-pro-video"
        >
          <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4a5bcebe5fea8fd1b7c1d1c36&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </motion.div>

      {/* Floating UI elements over video */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <motion.div 
          className="text-center max-w-4xl mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            style={{
              fontFamily: 'SF Pro Display, -apple-system, system-ui, sans-serif',
              background: 'linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 60px rgba(255,255,255,0.3)'
            }}
            data-testid="video-overlay-title"
          >
            Experience the Future
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl text-white/90 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            viewport={{ once: true }}
            data-testid="video-overlay-subtitle"
          >
            Watch Apple Vision Pro transform reality
          </motion.p>

          {/* Advanced floating elements */}
          <motion.div 
            className="absolute -top-20 -left-20 w-40 h-40 rounded-full opacity-30"
            style={{
              background: 'radial-gradient(circle, #3b82f6, #8b5cf6)',
              filter: 'blur(20px)'
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-25"
            style={{
              background: 'conic-gradient(from 180deg, #ec4899, #8b5cf6, #3b82f6)',
              filter: 'blur(15px)'
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 0.8, 1.1, 1]
            }}
            transition={{ duration: 12, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Progress indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        viewport={{ once: true }}
      >
        <div className="glass-morphism rounded-full px-6 py-3 border border-white/20">
          <p className="text-white text-sm font-medium" data-testid="video-progress-text">
            Scroll to continue exploring
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default FullscreenVideo;