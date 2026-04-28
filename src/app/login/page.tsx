"use client";

import { LidarGrid } from "@/components/background/LidarGrid";
import { MoveRight, MoveLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    // Bypassing real logic if env vars are missing so the user can test the dashboard UI.
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
       console.warn("Missing Supabase credentials. Bypassing auth via Demo mode.");
       router.push("/dashboard");
       return;
    }

    const supabase = createClient();
    
    if (isSignUp) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        setLoading(false);
      } else {
        if (data?.session) {
           router.push("/dashboard");
        } else {
           setSuccessMessage("Account created! Please check your email to verify your account.");
           setLoading(false);
        }
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(error.message);
        setLoading(false);
      } else {
        router.push("/dashboard");
      }
    }
  };

  const handleForgotPassword = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address first.");
      return;
    }
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccessMessage("Password reset instructions sent! Please check your email.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen relative flex items-center justify-center bg-black px-4 sm:px-6">
      <LidarGrid className="opacity-30 fixed inset-0 pointer-events-none" />
      
      <div className="w-full max-w-md space-y-8 relative z-10 glassmorphism p-8 rounded-2xl border border-white/10 shadow-neon">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-[#00f2ff] transition-colors mb-6">
            <MoveLeft className="w-4 h-4 mr-2" /> Back to Home
          </Link>
          <div className="text-center">
          <div className="mx-auto w-12 h-12 rounded bg-gradient-to-br from-[#00f2ff] to-[#ff4b2b] flex items-center justify-center p-0.5 mb-6 shadow-[0_0_15px_rgba(0,242,255,0.4)]">
             <div className="w-full h-full bg-black rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">MS</span>
             </div>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Terminal Access
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Sign in to manage your API keys and models
          </p>
        </div>
        
        <form onSubmit={handleLogin} className="mt-8 space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded text-sm text-center">
              {error}
            </div>
          )}
          {successMessage && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-3 rounded text-sm text-center">
              {successMessage}
            </div>
          )}
          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="relative block w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-3 py-3 text-white placeholder-gray-500 focus:z-10 focus:border-[#00f2ff] focus:outline-none focus:ring-[#00f2ff] sm:text-sm transition-colors"
                placeholder="developer@example.com"
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="relative block w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-3 py-3 pr-10 text-white placeholder-gray-500 focus:z-10 focus:border-[#00f2ff] focus:outline-none focus:ring-[#00f2ff] sm:text-sm transition-colors"
                placeholder="••••••••"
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

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 rounded border-white/10 bg-black/50 text-[#00f2ff] focus:ring-[#00f2ff]"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <button 
                type="button" 
                onClick={handleForgotPassword}
                className="font-medium text-[#00f2ff] hover:text-[#00f2ff]/80"
              >
                Forgot your password?
              </button>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative flex w-full justify-center rounded-lg border border-transparent bg-[#00f2ff] px-4 py-3 text-sm font-semibold text-black transition-all hover:bg-[#00f2ff]/90 hover:shadow-neon focus:outline-none focus:ring-2 focus:ring-[#00f2ff] focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Authenticating..." : isSignUp ? "Create Account" : "Sign In"}
              <span className="absolute inset-y-0 right-0 flex items-center pr-3">
                <MoveRight className="h-4 w-4 text-black/70 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          </div>
          
          <div className="text-center mt-4">
             <span className="text-sm text-gray-400">
               {isSignUp ? "Already have an account? " : "Don't have an account? "}
               <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="text-[#ff4b2b] hover:underline font-medium">
                 {isSignUp ? "Sign In" : "Sign Up"}
               </button>
             </span>
          </div>
        </form>
      </div>
    </main>
  );
}
