"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TiltCard } from "@/components/ui/TiltCard";

const generateData = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    time: i,
    temperature: 60 + Math.random() * 20 + Math.sin(i / 2) * 10,
    speed: 1400 + Math.random() * 200 + Math.cos(i / 2) * 100,
  }));
};

export const TelemetryGraph = () => {
  const [data, setData] = useState(generateData());

  useEffect(() => {
    const interval = setInterval(() => {
      setData((currentData) => {
        const newData = [...currentData.slice(1)];
        const lastTime = newData[newData.length - 1].time;
        newData.push({
          time: lastTime + 1,
          temperature: 60 + Math.random() * 20 + Math.sin((lastTime + 1) / 2) * 10,
          speed: 1400 + Math.random() * 200 + Math.cos((lastTime + 1) / 2) * 100,
        });
        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <TiltCard className="w-full max-w-4xl p-6 bg-black/80 backdrop-blur-md border border-white/5 rounded-2xl mx-auto shadow-neon">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">Live Telemetry</h3>
          <p className="text-sm text-gray-400">Motor Speed vs Temperature</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#00f2ff] shadow-[#00f2ff]/50 shadow-sm" />
            <span className="text-xs text-gray-400 font-mono">COOLING</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff4b2b] shadow-[#ff4b2b]/50 shadow-sm animate-pulse" />
            <span className="text-xs text-[#ff4b2b] font-mono">HEAT WARNING</span>
          </div>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
            <XAxis dataKey="time" hide />
            <YAxis
              yAxisId="left"
              stroke="#00f2ff"
              tick={{ fill: "#00f2ff", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              domain={["dataMin - 10", "dataMax + 10"]}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#ff4b2b"
              tick={{ fill: "#ff4b2b", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              domain={["dataMin - 100", "dataMax + 100"]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                backdropFilter: "blur(10px)",
              }}
              itemStyle={{ color: "#fff", fontSize: "14px", fontWeight: "bold" }}
              labelStyle={{ display: "none" }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="temperature"
              stroke="#ff4b2b"
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
              name="Temp °C"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="speed"
              stroke="#00f2ff"
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
              name="Speed RPM"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </TiltCard>
  );
};
