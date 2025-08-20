import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";

const InteractiveExperience = () => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const handleDemoClick = (demoType: string) => {
    setActiveDemo(demoType);
    // In a real implementation, this would launch the interactive demo
    console.log(`Launching ${demoType} demo`);
  };

  return (
    <section id="experience" className="section-spacing bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6 text-white" data-testid="experience-title">
            Immerse Yourself
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" data-testid="experience-subtitle">
            Step into experiences that transform how you work, create, and connect.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-white" data-testid="work-dimensions-title">
                Work in New Dimensions
              </h3>
              <p className="text-gray-400 text-lg" data-testid="work-dimensions-description">
                Create your perfect workspace anywhere. Multiple apps float around you, 
                giving you unlimited screen real estate.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Unlimited Canvas",
                  description: "Apps and windows can be positioned anywhere in 3D space."
                },
                {
                  step: "2",
                  title: "Natural Interaction",
                  description: "Use your eyes to navigate and fingers to select with precision."
                },
                {
                  step: "3",
                  title: "Seamless Integration",
                  description: "Your Mac desktop expands into spatial computing seamlessly."
                }
              ].map((item, index) => (
                <motion.div 
                  key={item.step}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  data-testid={`step-${item.step}`}
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-white" data-testid={`step-title-${item.step}`}>
                      {item.title}
                    </h4>
                    <p className="text-gray-400" data-testid={`step-description-${item.step}`}>
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8 bg-gradient-to-br from-purple-900/20 to-blue-900/20">
              <div className="relative my-8">
                <img 
                  src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&h=900" 
                  alt="Person wearing Apple Vision Pro with hand controllers" 
                  className="w-full h-96 object-cover rounded-2xl mb-6 animate-levitate premium-hover shadow-2xl"
                  data-testid="workspace-demo-image"
                />
                
                {/* Floating UI elements animation */}
                <div className="absolute inset-8 pointer-events-none">
                  <motion.div 
                    className="absolute top-16 left-8 w-24 h-16 bg-white/20 rounded-lg"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                  <motion.div 
                    className="absolute top-32 right-12 w-32 h-20 bg-blue-500/30 rounded-lg"
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                  />
                  <motion.div 
                    className="absolute bottom-20 left-16 w-20 h-24 bg-green-500/30 rounded-lg"
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                  />
                </div>
                
                <div className="text-center">
                  <Button 
                    onClick={() => handleDemoClick('workspace')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
                    data-testid="button-try-demo"
                  >
                    {activeDemo === 'workspace' ? 'Loading Demo...' : 'Try Interactive Demo'}
                  </Button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveExperience;
