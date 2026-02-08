"use client";

import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";

export default function WhyNow() {
  const advantages = [
    "Works with existing hardware",
    "Invisible to normal viewers",
    "Patent-pending technology",
    "Built on open standards (C2PA)",
    "Scalable to billions of devices",
  ];

  return (
    <section className="py-20 bg-primary relative text-white overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 skew-x-12 origin-top"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-red-500 font-bold tracking-widest uppercase text-sm">
              The Window Is Closing
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mt-2 mb-6 text-glass-silver">
              Distinguishing real from fake will soon be impossible.
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Deepfake technology improves exponentially. By 2026, experts
              predict AI video will be indistinguishable from reality without
              cryptographic verification.
            </p>

            <ul className="space-y-4">
              {advantages.map((adv, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 text-lg"
                >
                  <div className="w-6 h-6 rounded-full bg-accent text-primary flex items-center justify-center flex-shrink-0">
                    <FiCheck size={14} />
                  </div>
                  {adv}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Graph/Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
          >
            <h3 className="text-2xl font-bold mb-6">
              AI Realism vs Detection Gap
            </h3>

            <div className="h-[300px] relative w-full border-l border-b border-white/20">
              {/* Graph Lines (Simplified CSS) */}
              <svg
                className="absolute inset-0 w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                {/* AI Capability Curve (Exponential) */}
                <path
                  d="M0,300 C100,280 200,200 400,20"
                  fill="none"
                  stroke="#ff3344"
                  strokeWidth="3"
                  strokeDasharray="5,5"
                />
                {/* Human Detection Capability (Flatlines) */}
                <path
                  d="M0,100 L400,280"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  opacity="0.5"
                />

                <text
                  x="350"
                  y="30"
                  fill="#ff3344"
                  fontSize="12"
                  fontWeight="bold"
                >
                  AI Capability
                </text>
                <text x="350" y="260" fill="white" fontSize="12" opacity="0.7">
                  Human Eye
                </text>
              </svg>

              <div className="absolute bottom-4 left-4 bg-accent/20 px-4 py-2 rounded text-accent text-sm font-bold border border-accent/20">
                We are here (2026)
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-400 text-center">
              Without Glassstamp, the &quot;Verification Gap&quot; becomes
              unbridgeable.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
