"use client";

import InteractiveDemo from "./InteractiveDemo";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

export default function Solution() {
  const steps = [
    "Integrate via simple SDK",
    "Record content naturally",
    "Cryptographic proof embeds automatically",
    "Instant verification for viewers",
  ];

  return (
    <section className="py-20 bg-primary text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-10"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-heading mb-4 text-glass-silver">
            Intelligent Verification
          </h2>
          <p className="text-xl text-gray-300">
            That thinks like a human, verifying reality in real-time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold text-accent">
              An Unbreakable Chain of Trust
            </h3>
            <p className="text-lg text-glass-silver leading-relaxed font-medium"></p>

            <div className="space-y-4">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-default"
                >
                  <FiCheckCircle className="text-accent w-6 h-6 flex-shrink-0" />
                  <span className="font-medium text-lg">{step}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full"
          >
            <InteractiveDemo />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
