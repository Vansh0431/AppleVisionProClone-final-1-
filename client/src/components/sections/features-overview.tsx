import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { FEATURES } from "@/lib/constants";

const FeaturesOverview = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  return (
    <section id="overview" className="section-spacing bg-gray-100 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6" data-testid="features-title">
            Revolutionary Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="features-subtitle">
            Vision Pro seamlessly blends digital content with your physical space.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <GlassCard 
                variant="interactive" 
                className="p-8 h-full bg-white/80 text-black group cursor-pointer premium-hover premium-glass"
                data-testid={`feature-card-${index}`}
              >
                <div 
                  className="overflow-hidden rounded-2xl mb-6 relative"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {hoveredIndex === index ? (
                    <video 
                      src={feature.video}
                      autoPlay
                      muted
                      loop
                      className="w-full h-48 object-cover hover-video"
                      data-testid={`feature-video-${index}`}
                    />
                  ) : (
                    <img 
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      data-testid={`feature-image-${index}`}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4" data-testid={`feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-gray-600" data-testid={`feature-description-${index}`}>
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesOverview;
