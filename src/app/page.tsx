import { Hero } from "@/components/sections/Hero";
import { FeaturesBento } from "@/components/sections/FeaturesBento";
import { Pricing } from "@/components/sections/Pricing";
import Link from "next/link";
import { Terminal } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-black text-white selection:bg-[#00f2ff]/30">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#00f2ff] to-[#ff4b2b] flex items-center justify-center p-0.5 shadow-neon">
               <div className="w-full h-full bg-black rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold text-xs">MS</span>
               </div>
            </div>
            <span className="font-bold text-lg tracking-tight">MotorSense<span className="text-[#00f2ff]"> AI</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard"
              className="group flex items-center gap-2 text-sm font-medium border border-[#00f2ff]/30 text-[#00f2ff] bg-[#00f2ff]/10 hover:bg-[#00f2ff]/20 px-4 py-2 rounded-lg transition-all"
            >
              <Terminal className="w-4 h-4" />
              <span className="hidden sm:inline">Developer Dashboard</span>
            </Link>
          </div>
        </div>
      </nav>

      <Hero />
      <div id="features">
        <FeaturesBento />
      </div>
      <div id="pricing">
        <Pricing />
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight text-white/50">MotorSense AI</span>
          </div>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} MotorSense AI. Industrial predictive maintenance.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-[#00f2ff] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#00f2ff] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#00f2ff] transition-colors">Status</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
