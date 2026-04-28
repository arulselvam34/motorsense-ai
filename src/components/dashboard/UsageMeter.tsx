"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const UsageMeter = () => {
  const [usage, setUsage] = useState(0);
  const limit = 100000;

  useEffect(() => {
    // Simulate usage filling up
    const interval = setInterval(() => {
      setUsage((prev) => {
        const increment = Math.floor(Math.random() * 50) + 10;
        return Math.min(prev + increment, limit);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const percentage = (usage / limit) * 100;
  
  // Color changes from cyan to red as it fills
  const isWarning = percentage > 80;

  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl p-6 border border-white/5 bg-[#0a0a0a] shadow-[0_4px_30px_rgba(0,0,0,0.5)] mt-6">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-lg font-bold text-white mb-1">API Usage</h3>
          <p className="text-sm text-gray-400">Current Billing Cycle</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-mono text-white">
            {usage.toLocaleString("en-US")} <span className="text-sm text-gray-500">/ {limit.toLocaleString("en-US")}</span>
          </div>
        </div>
      </div>

      <div className="h-3 w-full bg-black rounded-full overflow-hidden border border-white/10 relative">
        <motion.div
          animate={{ width: `${percentage}%` }}
          transition={{ type: "spring", bounce: 0 }}
          className={`h-full rounded-full relative ${
            isWarning ? "bg-[#ff4b2b]" : "bg-[#00f2ff]"
          }`}
        >
          {/* Subtle glow effect on the progress bar itself */}
          <div className={`absolute top-0 right-0 h-full w-10 bg-white/30 blur-[2px]`} />
        </motion.div>
      </div>
      
      <div className="flex justify-between mt-3 text-xs text-gray-500">
        <span>0</span>
        {isWarning && <span className="text-[#ff4b2b] animate-pulse">Approaching Limit</span>}
        <span>100k</span>
      </div>
    </div>
  );
};
