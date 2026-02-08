"use client";

import { motion } from "framer-motion";

interface VerificationStampProps {
  state: "valid" | "warning";
  className?: string;
}

export default function VerificationStamp({
  state,
  className = "",
}: VerificationStampProps) {
  const isWarning = state === "warning";

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Animated Rings */}
      <motion.div
        animate={{
          scale: isWarning ? [1, 1.2, 1] : 1,
          opacity: isWarning ? [0.5, 0.8, 0.5] : 0.1,
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute inset-0 rounded-full border-2 ${
          isWarning
            ? "border-red-500 shadow-[0_0_20px_rgba(255,51,68,0.6)]"
            : "border-accent/30"
        }`}
      />
      <motion.div
        animate={{
          scale: isWarning ? [1, 1.1, 1] : 1,
          opacity: isWarning ? [0.5, 0.8, 0.5] : 0.1,
        }}
        transition={{
          duration: 2,
          delay: 0.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute inset-2 rounded-full border-2 ${
          isWarning ? "border-red-500" : "border-accent/30"
        }`}
      />

      {/* Core Stamp */}
      <div
        className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center border-4 backdrop-blur-md transition-all duration-500 ${
          isWarning
            ? "border-red-600 bg-red-900/40 shadow-[0_0_30px_rgba(255,51,68,0.5)]"
            : "border-accent/50 bg-primary/20 shadow-[0_0_15px_rgba(0,212,255,0.2)]"
        }`}
      >
        <div className="text-center font-bold tracking-wider text-[10px] leading-tight">
          {isWarning ? (
            <span className="text-red-500 drop-shadow-[0_0_8px_rgba(255,51,68,1)] block">
              AI DETECTED
              <br />
              <span className="text-lg">⚠</span>
              <br />
              WARNING
            </span>
          ) : (
            <span className="text-accent drop-shadow-[0_0_8px_rgba(0,212,255,0.8)] block">
              VERIFIED
              <br />
              <div className="h-0.5 w-8 bg-accent mx-auto my-1"></div>
              HUMAN
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
