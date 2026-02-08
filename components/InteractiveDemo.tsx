"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VerificationStamp from "./VerificationStamp";

export default function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState<"real" | "fake">("real");

  // Hydration fix
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-white/5 dark:bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
      <div className="flex justify-center mb-6 space-x-4">
        <button
          onClick={() => setActiveTab("real")}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            activeTab === "real"
              ? "bg-accent text-primary shadow-lg scale-105"
              : "bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          100% Human Video
        </button>
        <button
          onClick={() => setActiveTab("fake")}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            activeTab === "fake"
              ? "bg-red-500 text-white shadow-lg scale-105"
              : "bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          AI-Generated Video
        </button>
      </div>

      <div className="relative aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center">
        {/* Placeholder for Video Content */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
          <span className="text-white/20 text-4xl font-bold uppercase tracking-widest text-center px-4">
            {activeTab === "real" ? "Authentic Footage" : "Deepfake Simulation"}
          </span>
        </div>

        {/* Simulating Noise/Overlay for Fake */}
        <AnimatePresence mode="wait">
          {activeTab === "fake" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-red-500/10 mix-blend-overlay pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Stamp Overlay */}
        <div className="absolute top-4 right-4 group cursor-pointer">
          <VerificationStamp
            state={activeTab === "real" ? "valid" : "warning"}
            className="transform scale-75 md:scale-100 transition-transform group-hover:scale-110"
          />
        </div>

        {/* Simulated Metadata Overlay */}
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md p-3 rounded text-xs font-mono text-green-400 border-l-2 border-green-500 flex flex-col gap-1">
          <div>TIMESTAMP: {new Date().toLocaleTimeString()}</div>
          <div
            className={activeTab === "real" ? "text-green-400" : "text-red-400"}
          >
            DEVICE_ID:{" "}
            {activeTab === "real" ? "CAM-8839-SECURE" : "UNKNOWN_SOURCE"}
          </div>
          <div
            className={activeTab === "real" ? "text-green-400" : "text-red-400"}
          >
            SIGNATURE:{" "}
            {activeTab === "real" ? "VALID_C2PA_SHA256" : "INVALID_SIG_FAILURE"}
          </div>
        </div>
      </div>
    </div>
  );
}
