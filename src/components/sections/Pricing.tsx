"use client";

import { Check, Shield } from "lucide-react";
import Link from "next/link";

export const Pricing = () => {
  return (
    <section className="relative px-6 py-24 object-cover" style={{ 
      backgroundImage: "url('https://images.unsplash.com/photo-1549646633-82087611abed?q=80&w=2670&auto=format&fit=crop')",
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
    }}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />
      
      <div className="relative max-w-4xl mx-auto z-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white mb-4 sm:text-5xl">
          Scale with Confidence
        </h2>
        <p className="text-gray-300 mb-16">
          Predictive maintenance for a single motor or your entire gigafactory.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto text-left">
          {/* Pro Plan */}
          <div className="glassmorphism rounded-2xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <Shield className="w-6 h-6 text-[#00f2ff]" />
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">Pro API</h3>
            <div className="mb-6 flex items-baseline">
              <span className="text-4xl font-extrabold text-[#00f2ff]">$20</span>
              <span className="text-gray-400 ml-2">/ month</span>
            </div>
            
            <ul className="space-y-4 mb-8">
              {['100k API Requests', 'Email Support', '99.9% Uptime SLA', 'Standard Telemetry Models'].map((feature, i) => (
                <li key={i} className="flex items-center text-gray-300 text-sm">
                  <Check className="w-4 h-4 text-[#00f2ff] mr-3 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <Link href="/contact" className="w-full block text-center bg-[#00f2ff]/20 text-[#00f2ff] font-semibold py-3 rounded-lg border border-[#00f2ff]/50 transition-all hover:bg-[#00f2ff] hover:text-black hover:shadow-neon">
              Subscribe Now
            </Link>
          </div>

          {/* Enterprise Plan */}
          <div className="glassmorphism rounded-2xl p-8 relative overflow-hidden border-[#ff4b2b]/30">
            <div className="absolute inset-x-0 top-0 h-1 bg-[#ff4b2b]" />
            
            <h3 className="text-xl font-bold text-white mb-2">Enterprise Platform</h3>
            <div className="mb-6 flex items-baseline">
              <span className="text-4xl font-extrabold text-[#ff4b2b]">Custom</span>
            </div>
            
            <ul className="space-y-4 mb-8">
              {['Unlimited API Requests', 'Dedicated Account Manager', 'Custom Model Training', 'On-premise Deployment'].map((feature, i) => (
                <li key={i} className="flex items-center text-gray-300 text-sm">
                  <Check className="w-4 h-4 text-[#ff4b2b] mr-3 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <Link href="/contact" className="w-full block text-center bg-[#ff4b2b]/20 text-[#ff4b2b] font-semibold py-3 rounded-lg border border-[#ff4b2b]/50 transition-all hover:bg-[#ff4b2b] hover:text-white shadow-[0_0_15px_rgba(255,75,43,0.3)]">
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
