"use client";

import { useState } from "react";
import { Copy, Check, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export const ApiKeyTerminal = ({ userEmail }: { userEmail?: string }) => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate-key", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setApiKey(data.key);
      }
    } catch (error) {
      console.error("Failed to generate key", error);
    }
    setIsGenerating(false);
  };

  const copyToClipboard = async () => {
    if (!apiKey) return;
    await navigator.clipboard.writeText(apiKey);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-neon mt-8">
      {/* Terminal Header */}
      <div className="flex items-center px-4 py-3 border-b border-white/10 bg-black">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="mx-auto flex items-center text-xs text-gray-400 font-mono">
          <Terminal className="w-3 h-3 mr-2" />
          motorsense-auth-cli
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-6 font-mono text-sm leading-relaxed">
        <div className="text-gray-400 mb-4 overflow-x-auto break-all sm:break-normal">
          <span className="whitespace-nowrap">$ <span className="text-green-400">motorsense</span> auth status</span>
          <br />
          <span className="text-gray-500 text-xs sm:text-sm">Authenticated as: {userEmail || "developer@example.com"}</span>
        </div>

        {!apiKey ? (
          <div className="text-gray-400 mb-6 overflow-x-auto">
            <span className="whitespace-nowrap">$ <span className="text-green-400">motorsense</span> keys generate --env=production</span>
            <br />
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="mt-4 w-full sm:w-auto px-4 py-2 bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/30 rounded hover:bg-[#00f2ff]/20 transition-colors disabled:opacity-50 flex items-center justify-center sm:justify-start"
            >
              {isGenerating ? "Generating..." : "Execute Command"}
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gray-400"
          >
            <div className="overflow-x-auto whitespace-nowrap mb-2">
              $ <span className="text-green-400">motorsense</span> keys show --live
            </div>
            <div className="p-4 bg-black/50 border border-[#00f2ff]/20 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3 w-full">
                <span className="text-[#00f2ff] shrink-0 font-bold">API_KEY</span>
                <span className="hidden sm:inline text-gray-600 shrink-0">=</span>
                <span className="text-white break-all text-xs sm:text-sm">{apiKey}</span>
              </div>
              <button
                onClick={copyToClipboard}
                className="w-full sm:w-auto p-2 text-gray-400 hover:text-white transition-colors hover:bg-white/5 rounded border border-white/5 sm:border-none flex justify-center items-center"
                title="Copy to clipboard"
              >
                {isCopied ? (
                  <Check className="w-5 h-5 text-green-400" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
            {isCopied && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-2 text-green-400 text-xs flex items-center"
              >
                <Check className="w-3 h-3 mr-1" /> Copied to clipboard
              </motion.div>
            )}
            
            <div className="mt-6 text-yellow-500/80 text-xs">
              <span className="font-bold">Warning:</span> Keep this key secret. Do not expose it in client-side code.
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
