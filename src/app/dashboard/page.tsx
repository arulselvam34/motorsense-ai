"use client";

import { ApiKeyTerminal } from "@/components/dashboard/ApiKeyTerminal";
import { UsageMeter } from "@/components/dashboard/UsageMeter";
import { LidarGrid } from "@/components/background/LidarGrid";
import { LogOut, Home } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string>("Loading...");

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        setUserEmail(user.email);
      } else {
        setUserEmail("developer@example.com (Demo)");
      }
    };
    fetchUser();
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  };
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col">
      <LidarGrid className="opacity-20 fixed inset-0 pointer-events-none" />
      
      {/* Navigation Bar */}
      <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#00f2ff] to-[#ff4b2b] flex items-center justify-center p-0.5">
               <div className="w-full h-full bg-black rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold text-xs">MS</span>
               </div>
            </div>
            <span className="font-bold text-lg tracking-tight">MotorSense<span className="text-[#00f2ff]"> AI</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-2">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <button 
              onClick={handleSignOut}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 relative z-10 py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 border-b border-white/10 pb-6">
            <h1 className="text-3xl font-bold mb-2">Developer Dashboard</h1>
            <p className="text-gray-400">Manage your API keys, view usage, and configure webhooks.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section>
                 <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-[#00f2ff] shadow-neon animate-pulse" />
                   Authentication Tokens
                 </h2>
                 <p className="text-sm text-gray-400 mb-6">
                   Use these keys to authenticate requests to the MotorSense AI backend. 
                   Keys are tied directly to your billing limits.
                 </p>
                 <ApiKeyTerminal userEmail={userEmail} />
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-4 mt-12">Usage Metrics</h2>
                <UsageMeter />
              </section>
            </div>

            <div className="space-y-6">
              {/* Quick Links / Status Panel */}
              <div className="glassmorphism rounded-xl p-6 border border-white/5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">System Status</h3>
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                     <span className="text-sm">Main API</span>
                     <span className="px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded text-xs">Operational</span>
                   </div>
                   <div className="flex items-center justify-between">
                     <span className="text-sm">Model Training</span>
                     <span className="px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded text-xs">Operational</span>
                   </div>
                   <div className="flex items-center justify-between">
                     <span className="text-sm">Webhooks</span>
                     <span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded text-xs">Degraded</span>
                   </div>
                </div>
              </div>
              
              <div className="glassmorphism rounded-xl p-6 border border-white/5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Documentation</h3>
                <ul className="space-y-3 text-sm">
                  <li><a href="#" className="text-[#00f2ff] hover:underline">Quickstart Guide</a></li>
                  <li><a href="#" className="text-[#00f2ff] hover:underline">API Reference</a></li>
                  <li><a href="#" className="text-[#00f2ff] hover:underline">WebSocket Integration</a></li>
                  <li><a href="#" className="text-[#00f2ff] hover:underline">Model Architecture details</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
