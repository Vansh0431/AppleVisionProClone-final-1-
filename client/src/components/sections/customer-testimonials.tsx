import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { TESTIMONIALS } from "@/lib/constants";

const CustomerTestimonials = () => {
  return (
    <section className="section-spacing bg-gray-100 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6" data-testid="testimonials-title">
            What Early Users Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="testimonials-subtitle">
            Hear from innovators who are already transforming their workflows with Vision Pro.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <GlassCard 
                variant="interactive" 
                className="p-8 h-full bg-white/90 hover:bg-white/95"
                data-testid={`testimonial-card-${testimonial.name.toLowerCase()}`}
              >
                <div 
                  className="w-16 h-16 rounded-full mb-4 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl"
                  data-testid={`icon-${testimonial.name.toLowerCase()}`}
                >
                  {testimonial.icon}
                </div>
                
                <div className="mb-4">
                  <div className="flex text-yellow-500 mb-2">
                    <span data-testid={`rating-${testimonial.name.toLowerCase()}`}>★★★★★</span>
                  </div>
                  <p className="text-gray-700 italic" data-testid={`content-${testimonial.name.toLowerCase()}`}>
                    "{testimonial.content}"
                  </p>
                </div>
                
                <div>
                  <p className="font-bold text-black" data-testid={`name-${testimonial.name.toLowerCase()}`}>
                    {testimonial.name}
                  </p>
                  <p className="text-gray-600 text-sm" data-testid={`role-${testimonial.name.toLowerCase()}`}>
                    {testimonial.role}, {testimonial.location}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerTestimonials;
