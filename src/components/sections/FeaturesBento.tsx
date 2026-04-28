"use client";

import { TiltCard } from "@/components/ui/TiltCard";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TelemetryGraph } from "./TelemetryGraph";
import { Zap, ShieldAlert, Cpu, Activity } from "lucide-react";

export const FeaturesBento = () => {
  return (
    <section className="relative bg-black px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Industrial-Grade AI Infrastructure
          </h2>
          <p className="mt-4 text-gray-400">
            Deployed locally. Scaled globally. Precision-engineered for high-torque systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Visual Card - spans 2 cols */}
          <div className="relative md:col-span-2 group rounded-xl">
            <BorderBeam duration={12} delay={0} />
            <div className="h-full bg-[#0a0a0a] rounded-xl p-6 border border-white/5 relative overflow-hidden flex flex-col justify-between min-h-[400px]">
               <div className="z-10 relative">
                  <div className="w-12 h-12 rounded-lg bg-[#00f2ff]/10 flex items-center justify-center mb-4 border border-[#00f2ff]/20">
                    <Activity className="text-[#00f2ff] w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Real-time Telemetry</h3>
                  <p className="text-gray-400 max-w-sm mb-6">
                    Stream data directly into our prediction engine. Millisecond latency on temperature forecasting.
                  </p>
               </div>
               <div className="relative z-10 w-full md:absolute md:bottom-0 md:right-0 md:w-3/4 md:translate-x-12 md:translate-y-12">
                   <TelemetryGraph />
               </div>
            </div>
          </div>

          {/* Feature 2 */}
          <TiltCard className="flex flex-col p-6 min-h-[300px]">
            <div className="w-12 h-12 rounded-lg bg-[#ff4b2b]/10 flex items-center justify-center mb-4 border border-[#ff4b2b]/20">
              <ShieldAlert className="text-[#ff4b2b] w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Anomaly Detection</h3>
            <p className="text-gray-400">
              Catch stator and rotor faults before they lead to catastrophic failure. 
              Our models are trained on petabytes of industrial data.
            </p>
            <div className="mt-auto pt-6">
              <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-transparent to-[#ff4b2b] animate-pulse rounded-full" />
              </div>
            </div>
          </TiltCard>

          {/* Feature 3 */}
          <TiltCard className="flex flex-col p-6 min-h-[300px]">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 border border-purple-500/20">
              <Cpu className="text-purple-400 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Edge Compatible</h3>
            <p className="text-gray-400">
              Compile our models for deployment on secure edge devices. No internet required for safety-critical systems.
            </p>
          </TiltCard>

          {/* Feature 4 - spans 2 cols */}
          <div className="relative md:col-span-2 group rounded-xl">
             <BorderBeam duration={8} delay={4} colorFrom="#ff4b2b" colorTo="#00f2ff" />
             <div className="h-full bg-[#0a0a0a] rounded-xl p-6 border border-white/5">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4 border border-green-500/20">
                  <Zap className="text-green-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">High-Speed API</h3>
                <p className="text-gray-400 max-w-xl">
                  REST and WebSocket endpoints designed for high-frequency sensor data. 
                  Process up to 100,000 events per second per node.
                </p>

                <div className="mt-6 bg-black rounded-lg p-4 font-mono text-xs sm:text-sm text-gray-300 border border-white/5 overflow-x-auto whitespace-pre-wrap sm:whitespace-nowrap">
                  <span className="text-green-400">POST</span> /api/v1/predict
                  <br />
                  <span className="text-gray-500">{'{'}</span>
                  <br />
                  &nbsp;&nbsp;<span className="text-[#00f2ff]">"sensor_id"</span>: <span className="text-orange-300">"m_omega_09"</span>,
                  <br />
                  &nbsp;&nbsp;<span className="text-[#00f2ff]">"rpm"</span>: <span className="text-purple-300">3450</span>,
                  <br />
                  &nbsp;&nbsp;<span className="text-[#00f2ff]">"stator_temp"</span>: <span className="text-purple-300">85.2</span>
                  <br />
                  <span className="text-gray-500">{'}'}</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
