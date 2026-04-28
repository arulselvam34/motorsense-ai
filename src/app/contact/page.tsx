"use client";

import { LidarGrid } from "@/components/background/LidarGrid";
import { MoveLeft, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      // Using FormSubmit.co to email directly without needing a custom backend SMTP server
      const response = await fetch("https://formsubmit.co/ajax/arulselvamdevaraj@gmail.com", {
          method: "POST",
          headers: { 
              'Content-Type': 'application/json',
              'Accept': 'application/json'
          },
          body: JSON.stringify({
              _subject: `New MotorSense Contact from ${data.name}`,
              Name: data.name,
              Email: data.email,
              Interest: data.interest,
              Message: data.message
          })
      });

      if (response.ok) {
        setSuccess(true);
      } else {
        alert("Server failed to send message. Please try again.");
      }
    } catch (error) {
      alert("Network error sending message.");
    }
    
    setLoading(false);
  };

  return (
    <main className="min-h-screen relative flex flex-col bg-black text-white px-4">
      <LidarGrid className="opacity-20 fixed inset-0 pointer-events-none" />
      
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-24 flex items-center relative z-10">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-[#00f2ff] transition-colors">
            <MoveLeft className="w-4 h-4 mr-2" /> Back to Home
          </Link>
      </div>

      <div className="w-full max-w-3xl mx-auto flex-1 flex flex-col justify-center pb-24 relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-4 text-white">Contact Sales & Support</h1>
          <p className="text-gray-400">
            Interested in our Enterprise plan or have technical questions? Reach out to our specialized engineering team.
          </p>
        </div>

        <div className="glassmorphism rounded-2xl p-8 border border-white/10 shadow-neon bg-black/60 backdrop-blur-xl">
          {success ? (
             <div className="text-center py-12">
               <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 mx-auto flex items-center justify-center mb-6">
                 <Send className="w-8 h-8" />
               </div>
               <h3 className="text-2xl font-bold text-white mb-2">Message Received</h3>
               <p className="text-gray-400 mb-6">Our team will get back to you within 24 hours.</p>
               <button onClick={() => setSuccess(false)} className="text-[#00f2ff] hover:underline font-medium">Send another message</button>
             </div>
          ) : (
             <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                  <input name="name" type="text" required className="w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-gray-600 focus:border-[#00f2ff] focus:outline-none focus:ring-[#00f2ff] transition-colors" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Work Email</label>
                  <input name="email" type="email" required className="w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-gray-600 focus:border-[#00f2ff] focus:outline-none focus:ring-[#00f2ff] transition-colors" placeholder="john@company.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Interest</label>
                <select name="interest" className="w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white focus:border-[#00f2ff] focus:outline-none focus:ring-[#00f2ff] transition-colors">
                  <option className="bg-black text-white">Enterprise Plan</option>
                  <option className="bg-black text-white">Pro API Upgrades</option>
                  <option className="bg-black text-white">Technical Support</option>
                  <option className="bg-black text-white">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea name="message" required rows={4} className="w-full appearance-none rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white placeholder-gray-600 focus:border-[#00f2ff] focus:outline-none focus:ring-[#00f2ff] transition-colors" placeholder="Tell us about your motor framework..." />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center rounded-lg border border-transparent bg-[#00f2ff] px-4 py-3 text-sm font-semibold text-black transition-all hover:bg-[#00f2ff]/90 hover:shadow-neon focus:outline-none focus:ring-2 focus:ring-[#00f2ff] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Submit Message"}
                {!loading && <Send className="w-4 h-4 ml-2" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
