"use client";

import { motion } from "framer-motion";
import { FiLock, FiClock, FiMapPin, FiSmartphone } from "react-icons/fi";
import { useState } from "react";

const pillars = [
  {
    icon: <FiLock className="w-8 h-8" />,
    title: "Cryptographic Binding",
    description:
      "Content is signed at the hardware level using industry-standard C2PA protocols.",
    detail:
      "Every frame carries a mathematical fingerprint that changes if even a single pixel is altered.",
  },
  {
    icon: <FiClock className="w-8 h-8" />,
    title: "Temporal Verification",
    description: "Blockchain-based timestamping creates an immutable record.",
    detail:
      "Prevents AI systems from pre-generating fake videos by anchoring them to a specific moment in time.",
  },
  {
    icon: <FiMapPin className="w-8 h-8" />,
    title: "Physical Reality Anchors",
    description:
      "Embedded markers prove the camera captured a real environment.",
    detail:
      "Our proprietary system detects screen refresh rates and depth cues to distinguish screens from reality.",
  },
  {
    icon: <FiSmartphone className="w-8 h-8" />,
    title: "Device Identity",
    description:
      "Secure hardware attestation ensures content originates from verified devices.",
    detail:
      "Prevents virtual camera injection attacks by verifying the trusted execution environment.",
  },
];

export default function Technology() {
  return (
    <section
      id="technology"
      className="py-20 bg-gray-50 dark:bg-gray-900 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent font-bold tracking-widest uppercase text-sm">
            Technology Overview
          </span>
          <h2 className="text-4xl font-bold font-heading mt-2 text-primary dark:text-white">
            Four Pillars of Unbreakable Trust
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => (
            <FlipCard key={idx} pillar={pillar} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlipCard({ pillar, idx }: { pillar: any; idx: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="group h-[320px] perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)} // For mobile touch
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: idx * 0.1 }}
        className="relative w-full h-full text-center transition-all duration-500 transform-style-3d"
        style={{ transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-white dark:bg-white/5 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-white/10 flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/20 text-accent flex items-center justify-center mb-6">
            {pillar.icon}
          </div>
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            {pillar.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {pillar.description}
          </p>
          <div className="absolute bottom-4 text-xs text-accent font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            Hover for details
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden bg-primary text-white p-8 rounded-2xl shadow-xl flex flex-col items-center justify-center rotate-y-180 bg-gradient-to-br from-primary to-blue-900 border border-accent/20">
          <h3 className="text-xl font-bold mb-4 text-accent">{pillar.title}</h3>
          <p className="text-gray-200 leading-relaxed text-sm">
            {pillar.detail}
          </p>
          <div className="mt-6 px-3 py-1 bg-white/10 rounded-full text-xs font-mono text-accent border border-accent/20">
            PATENT PENDING
          </div>
        </div>
      </motion.div>
    </div>
  );
}
