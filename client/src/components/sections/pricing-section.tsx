import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/constants";

const PricingSection = () => {
  const [selectedConfig, setSelectedConfig] = useState<string | null>(null);

  const handleConfigSelect = (config: string) => {
    setSelectedConfig(config);
    console.log(`Selected configuration: ${config}`);
  };

  return (
    <section id="pricing" className="section-spacing bg-gray-100 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold mb-6" data-testid="pricing-title">
            Choose Your Configuration
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="pricing-subtitle">
            Available in multiple storage options. Pricing in Indian Rupees.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Base Configuration */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <GlassCard 
              variant="interactive" 
              className={`p-8 h-full bg-white/90 hover:bg-white/95 ${
                selectedConfig === 'base' ? 'ring-2 ring-blue-500' : ''
              }`}
              data-testid="pricing-card-base"
            >
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4" data-testid="config-base-title">
                  {PRICING.base.storage}
                </h3>
                <div className="text-4xl font-bold mb-2" data-testid="price-base-inr">
                  ₹{PRICING.base.inr.toLocaleString('en-IN')}
                </div>
                <p className="text-gray-600" data-testid="config-base-description">
                  Base configuration
                </p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-3">✓</span>
                  256GB storage
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-3">✓</span>
                  M2 chip with 8-core CPU
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-3">✓</span>
                  10-core GPU
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-3">✓</span>
                  16GB unified memory
                </li>
              </ul>
              
              <Button 
                onClick={() => handleConfigSelect('base')}
                className={`w-full py-3 rounded-full font-medium transition-colors ${
                  selectedConfig === 'base' 
                    ? 'bg-blue-700 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                data-testid="button-select-base"
              >
                {selectedConfig === 'base' ? 'Selected' : 'Select 256GB'}
              </Button>
            </GlassCard>
          </motion.div>

          {/* Upgraded Configuration */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <GlassCard 
              variant="interactive" 
              className={`p-8 h-full bg-white/90 hover:bg-white/95 border-2 border-blue-500 ${
                selectedConfig === 'upgraded' ? 'ring-2 ring-blue-500' : ''
              }`}
              data-testid="pricing-card-upgraded"
            >
              <div className="text-center mb-8">
                <div className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  Recommended
                </div>
                <h3 className="text-2xl font-bold mb-4" data-testid="config-upgraded-title">
                  {PRICING.upgraded.storage}
                </h3>
                <div className="text-4xl font-bold mb-2" data-testid="price-upgraded-inr">
                  ₹{PRICING.upgraded.inr.toLocaleString('en-IN')}
                </div>
                <p className="text-gray-600" data-testid="config-upgraded-description">
                  More storage for creators
                </p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-3">✓</span>
                  512GB storage
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-3">✓</span>
                  M2 chip with 8-core CPU
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-3">✓</span>
                  10-core GPU
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="text-green-500 mr-3">✓</span>
                  16GB unified memory
                </li>
              </ul>
              
              <Button 
                onClick={() => handleConfigSelect('upgraded')}
                className={`w-full py-3 rounded-full font-medium transition-colors ${
                  selectedConfig === 'upgraded' 
                    ? 'bg-blue-700 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                data-testid="button-select-upgraded"
              >
                {selectedConfig === 'upgraded' ? 'Selected' : 'Select 512GB'}
              </Button>
            </GlassCard>
          </motion.div>
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 mb-4" data-testid="pricing-disclaimer">
            *Prices converted from USD. Final pricing may vary. 
            <br />EMI options starting at ₹8,055/month available.
          </p>
          <div className="space-x-4">
            <span className="text-sm text-gray-600">Payment Options:</span>
            <span className="text-sm bg-gray-200 px-3 py-1 rounded-full" data-testid="payment-credit-card">Credit Card</span>
            <span className="text-sm bg-gray-200 px-3 py-1 rounded-full" data-testid="payment-emi">EMI</span>
            <span className="text-sm bg-gray-200 px-3 py-1 rounded-full" data-testid="payment-net-banking">Net Banking</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
