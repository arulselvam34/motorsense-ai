"use client";

import { LidarGrid } from "@/components/background/LidarGrid";
import { MoveRight, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    
    // In Supabase, clicking the reset link automatically signs the user in 
    // inside the browser client. So we just call updateUser to set the new password!
    const { error } = await supabase.auth.updateUser({
      password: password
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
      // Wait a moment so they read the success message, then redirect to dashboard
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    }
  };

  return (
    <main className="min-h-screen relative flex items-center justify-center bg-black px-4 sm:px-6">
      <LidarGrid className="opacity-30 fixed inset-0 pointer-events-none" />
      
      <div className="w-full max-w-md space-y-8 relative z-10 glassmorphism p-8 rounded-2xl border border-white/10 shadow-neon">
        <div className="text-center">
          <div className="mx-auto w-12 h-12 rounded bg-gradient-to-br from-[#00f2ff] to-[#ff4b2b] flex items-center justify-center p-0.5 mb-6 shadow-[0_0_15px_rgba(0,242,255,0.4)]">
             <div className="w-full h-full bg-black rounded flex items-center justify-center">
                <Lock className="text-white w-5 h-5" />
             </div>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Reset Password
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Enter your new password below to regain access.
          </p>
        </div>
        
        {success ? (
           <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded text-sm text-center">
              Password updated successfully! Redirecting to dashboard...
           </div>
        ) : (
           <form onSubmit={handleUpdatePassword} className="mt-8 space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded text-sm text-center">
                {error}
              </div>
            )}
            
            <div className="space-y-4 rounded-md shadow-sm">
              <div className="relative">
                <label htmlFor="password" className="sr-only">
                  New Password
                </label>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="relative block w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-3 py-3 pr-10 text-white placeholder-gray-500 focus:z-10 focus:border-[#00f2ff] focus:outline-none focus:ring-[#00f2ff] sm:text-sm transition-colors"
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white transition-colors focus:outline-none z-20"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative flex w-full justify-center rounded-lg border border-transparent bg-[#00f2ff] px-4 py-3 text-sm font-semibold text-black transition-all hover:bg-[#00f2ff]/90 hover:shadow-neon focus:outline-none focus:ring-2 focus:ring-[#00f2ff] focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Updating..." : "Update Password"}
                <span className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <MoveRight className="h-4 w-4 text-black/70 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
