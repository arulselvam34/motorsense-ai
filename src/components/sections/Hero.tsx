"use client";

import { motion } from "framer-motion";
import { TextReveal } from "@/components/ui/TextReveal";
import { LidarGrid } from "@/components/background/LidarGrid";
import { MoveRight } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 py-24">
      <LidarGrid className="opacity-40" />
      
      {/* Radial gradient mask for background */}
      <div className="absolute inset-0 bg-black [mask-image:radial-gradient(circle_at_center,transparent_0%,black_100%)]" />

      <div className="z-10 flex flex-col items-center max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", bounce: 0.4, duration: 1 }}
          className="mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-[#00f2ff] shadow-neon backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00f2ff] opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00f2ff]"></span>
          </span>
          v2.0 API Now Live
        </motion.div>

        <TextReveal
          text="Predict the Unpredictable"
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-4"
        />
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-gradient-to-r from-white via-white/80 to-[#ff4b2b] bg-clip-text text-transparent text-3xl sm:text-4xl md:text-6xl font-extrabold pb-2"
        >
          Electric Motor Intelligence
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-6 max-w-2xl text-lg text-gray-400"
        >
          High-performance anomaly detection and temperature forecasting API.
          Integrate industrial-grade machine learning into your infrastructure in minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, type: "spring", bounce: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Link href="/login" className="group flex items-center justify-center gap-2 rounded-lg bg-[#00f2ff] px-8 py-3.5 text-sm font-bold text-black transition-all hover:bg-[#00f2ff]/90 hover:shadow-neon">
            Get API Key
            <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/docs" className="flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white">
            View Documentation
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
