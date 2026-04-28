import { LidarGrid } from "@/components/background/LidarGrid";
import { Terminal, MoveLeft, BookOpen, Key, Cpu, Code2 } from "lucide-react";
import Link from "next/link";

export default function Docs() {
  return (
    <main className="min-h-screen relative bg-black text-white px-4 sm:px-6 lg:px-8 py-12">
      <LidarGrid className="opacity-20 fixed inset-0 pointer-events-none" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-[#00f2ff] transition-colors mb-6">
            <MoveLeft className="w-4 h-4 mr-2" /> Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-4">
             <div className="w-10 h-10 rounded-lg bg-[#00f2ff]/10 flex items-center justify-center border border-[#00f2ff]/20 shadow-[0_0_15px_rgba(0,242,255,0.2)]">
               <BookOpen className="text-[#00f2ff] w-5 h-5" />
             </div>
             <h1 className="text-4xl font-extrabold tracking-tight">API Documentation</h1>
          </div>
          <p className="text-lg text-gray-400">
            Learn how to integrate the MotorSense AI anomaly detection and temperature forecasting engine into your industrial infrastructure.
          </p>
        </div>

        <div className="space-y-12">
          {/* Section 1: Authentication */}
          <section className="glassmorphism rounded-2xl p-8 border border-white/10 shadow-neon">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Key className="w-5 h-5 text-[#ff4b2b]" /> Authentication
            </h2>
            <p className="text-gray-300 mb-4 text-sm leading-relaxed">
              All requests to the MotorSense API require an API key in the Authorization header. You can generate and manage your API keys from the Developer Dashboard.
            </p>
            <div className="bg-black/80 rounded-lg p-4 font-mono text-sm border border-white/5 overflow-x-auto text-gray-300">
              <span className="text-purple-400">Authorization</span>: Bearer <span className="text-[#00f2ff]">ms_your_secret_api_key_here</span>
            </div>
          </section>

          {/* Section 2: Core Prediction Endpoint */}
          <section className="glassmorphism rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#00f2ff]" /> Core Prediction Engine
            </h2>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Submit your active telemetry statistics to receive millisecond-latency anomaly scores and temperature forecasts.
            </p>
            
            <div className="mb-4 flex items-center gap-3">
              <span className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/30 rounded text-sm font-bold uppercase tracking-wide">POST</span>
              <code className="text-[#00f2ff] text-sm">https://api.motorsense.ai/v2/predict</code>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Request Body</h3>
                <div className="bg-black/80 rounded-lg p-4 font-mono text-xs border border-white/5 text-gray-300 h-full">
<pre>{`{
  "sensor_id": "m_omega_09",
  "ambient_temp": 24.5,
  "rpm": 3450,
  "stator_voltage": 415.2,
  "stator_current": 12.4
}`}</pre>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Response (200 OK)</h3>
                <div className="bg-black/80 rounded-lg p-4 font-mono text-xs border border-white/5 text-gray-300 h-full">
<pre>{`{
  "status": "healthy",
  "anomaly_score": 0.042,
  "forecast_15m": {
    "stator_temp": 86.4,
    "rotor_temp": 82.1
  },
  "warnings": []
}`}</pre>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Integration Example */}
          <section className="glassmorphism rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-yellow-400" /> Python Integration
            </h2>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Use standard request libraries to hook up your PLC or IoT Edge Gateway directly to our Python FastAPI backends.
            </p>

            <div className="bg-black/80 rounded-lg p-4 font-mono text-sm border border-white/5 overflow-x-auto text-gray-300">
<pre className="text-sm">
<span className="text-[#ff4b2b]">import</span> requests{'\n'}
<span className="text-[#ff4b2b]">import</span> json{'\n\n'}
url = <span className="text-[#00f2ff]">"https://api.motorsense.ai/v2/predict"</span>{'\n'}
headers = {'{'}{'\n'}
{'  '}<span className="text-[#00f2ff]">"Authorization"</span>: <span className="text-[#00f2ff]">"Bearer ms_abc123"</span>,{'\n'}
{'  '}<span className="text-[#00f2ff]">"Content-Type"</span>: <span className="text-[#00f2ff]">"application/json"</span>{'\n'}
{'}'}{'\n\n'}
payload = {'{'}{'\n'}
{'  '}<span className="text-[#00f2ff]">"sensor_id"</span>: <span className="text-[#00f2ff]">"m_omega_09"</span>,{'\n'}
{'  '}<span className="text-[#00f2ff]">"ambient_temp"</span>: <span className="text-purple-400">22.1</span>,{'\n'}
{'  '}<span className="text-[#00f2ff]">"rpm"</span>: <span className="text-purple-400">3500</span>{'\n'}
{'}'}{'\n\n'}

response = requests.post(url, headers=headers, json=payload){'\n'}
<span className="text-[#ff4b2b]">print</span>(response.json())
</pre>
            </div>
          </section>

          {/* Note */}
          <div className="bg-[#ff4b2b]/10 border border-[#ff4b2b]/30 rounded-xl p-4 flex items-start gap-4">
             <div className="w-8 h-8 rounded-full bg-[#ff4b2b]/20 flex items-center justify-center flex-shrink-0 mt-1">
               <span className="text-[#ff4b2b] font-bold">!</span>
             </div>
             <div>
               <h4 className="font-bold text-[#ff4b2b] mb-1">Architecture Note</h4>
               <p className="text-sm text-gray-400 leading-relaxed">
                 The MotorSense Python backend utilizes FastAPI and is capable of processing payloads concurrently via Uvicorn. Data is serialized efficiently using Pydantic, ensuring type-safe inputs that prevent hallucinated engine fault predictions.
               </p>
             </div>
          </div>
        </div>
      </div>
    </main>
  );
}
