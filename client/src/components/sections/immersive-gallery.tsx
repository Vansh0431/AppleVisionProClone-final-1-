import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/constants";

const ImmersiveGallery = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handleVideoPlay = (itemTitle: string) => {
    setActiveVideo(itemTitle);
    console.log(`Playing video: ${itemTitle}`);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          // Auto-play all videos when section comes into view
          videoRefs.current.forEach(video => {
            if (video) {
              video.play().catch(console.log);
            }
          });
        } else {
          // Pause all videos when section leaves view
          videoRefs.current.forEach(video => {
            if (video) {
              video.pause();
            }
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-spacing bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6 text-white" data-testid="gallery-title">
            See It in Action
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" data-testid="gallery-subtitle">
            Experience the future through immersive spatial videos and 3D content.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div 
              key={item.title}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              onClick={() => handleVideoPlay(item.title)}
              data-testid={`gallery-item-${index}`}
            >
              <div className="relative overflow-hidden rounded-3xl">
                <video 
                  ref={el => videoRefs.current[index] = el}
                  src={item.video}
                  muted
                  loop
                  playsInline
                  className="w-full h-80 object-cover hover-video"
                  data-testid={`gallery-video-${index}`}
                  poster={item.image}
                />
                <img 
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-80 object-cover transition-all duration-500 group-hover:opacity-0"
                  data-testid={`gallery-image-${index}`}
                  style={{ opacity: isInView ? 0 : 1 }}
                />
                
                {/* Video overlay */}
                <motion.div 
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
                >
                  <motion.button 
                    className="glass-morphism border border-white/20 text-white p-4 rounded-full hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    data-testid={`play-button-${index}`}
                  >
                    {activeVideo === item.title ? (
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                      </div>
                    ) : (
                      <Play className="w-8 h-8" fill="currentColor" />
                    )}
                  </motion.button>
                </motion.div>
                
                {/* Content overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold mb-2" data-testid={`gallery-item-title-${index}`}>
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm" data-testid={`gallery-item-description-${index}`}>
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImmersiveGallery;
