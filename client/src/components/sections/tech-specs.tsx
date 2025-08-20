import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { TECH_SPECS } from "@/lib/constants";

const TechSpecs = () => {
  return (
    <section id="tech-specs" className="section-spacing bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6 text-white" data-testid="tech-specs-title">
            Technical Excellence
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" data-testid="tech-specs-subtitle">
            Breakthrough technology that delivers unprecedented performance and comfort.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-8" data-testid="display-specs">
                <h3 className="text-2xl font-bold mb-6 text-white">Display</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Resolution</span>
                    <span className="text-white" data-testid="display-resolution">{TECH_SPECS.display.resolution}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Refresh Rate</span>
                    <span className="text-white" data-testid="display-refresh-rate">{TECH_SPECS.display.refreshRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Technology</span>
                    <span className="text-white" data-testid="display-technology">{TECH_SPECS.display.technology}</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-8" data-testid="processing-specs">
                <h3 className="text-2xl font-bold mb-6 text-white">Processing</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Main Chip</span>
                    <span className="text-white" data-testid="processing-main-chip">{TECH_SPECS.processing.mainChip}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Co-processor</span>
                    <span className="text-white" data-testid="processing-co-processor">{TECH_SPECS.processing.coProcessor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Memory</span>
                    <span className="text-white" data-testid="processing-memory">{TECH_SPECS.processing.memory}</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-8" data-testid="sensors-specs">
                <h3 className="text-2xl font-bold mb-6 text-white">Sensors</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Eye Tracking</span>
                    <span className="text-white" data-testid="sensors-eye-tracking">{TECH_SPECS.sensors.eyeTracking}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Hand Tracking</span>
                    <span className="text-white" data-testid="sensors-hand-tracking">{TECH_SPECS.sensors.handTracking}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Head Tracking</span>
                    <span className="text-white" data-testid="sensors-head-tracking">{TECH_SPECS.sensors.headTracking}</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-8" data-testid="audio-specs">
                <h3 className="text-2xl font-bold mb-6 text-white">Audio</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Spatial Audio</span>
                    <span className="text-white" data-testid="audio-spatial-audio">{TECH_SPECS.audio.spatialAudio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Microphones</span>
                    <span className="text-white" data-testid="audio-microphones">{TECH_SPECS.audio.microphones}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Audio</span>
                    <span className="text-white" data-testid="audio-drivers">{TECH_SPECS.audio.audio}</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSpecs;
