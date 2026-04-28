"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glareColor?: string;
}

export const TiltCard = ({
  children,
  className,
  glareColor = "rgba(0, 242, 255, 0.15)",
}: TiltCardProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) * 100;
    const mouseY = (e.clientY - rect.top) * 100;

    const rX = (mouseY / height - 50) * -0.15;
    const rY = (mouseX / width - 50) * 0.15;

    x.set(rX);
    y.set(rY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        rotateX: mouseXSpring,
        rotateY: mouseYSpring,
      }}
      className={cn(
        "relative rounded-xl border border-white/10 bg-black/40 p-1 transition-colors hover:bg-black/60",
        className
      )}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-50 rounded-xl transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseXSpring}px ${mouseYSpring}px,
              ${glareColor},
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </motion.div>
  );
};
