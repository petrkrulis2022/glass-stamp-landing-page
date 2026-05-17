"use client";

import { motion } from "framer-motion";
import VerificationStamp from "./VerificationStamp";
import { FiChevronRight, FiPlayCircle } from "react-icons/fi";
import Image from "next/image";
import { useState } from "react";
import TechRequestModal from "./TechRequestModal";

const typewriterVariants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: {
      delay: i * 0.05,
    },
  }),
};

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const headline = "Verifying Reality in the Age of AI".split("");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with animated gradients */}
      <div className="absolute inset-0 bg-primary z-0">
        {/* Subtle pattern placeholder */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="text-left space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold font-heading text-white leading-tight">
            All videos will soon be presumed fake,
            <span className="text-glass-silver">
              {" "}
              unless they bear the stamp proving authenticity.
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-accent text-sm font-medium backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Verifying Reality in the Age of AI
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-xl md:text-2xl text-glass-silver max-w-lg leading-relaxed font-semibold opacity-90"
          >
            The first cryptographic verification system that proves your video
            content is 100% human-made.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-all backdrop-blur-md"
            >
              <FiPlayCircle /> View Technology
            </button>
          </motion.div>
        </div>

        <TechRequestModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

        {/* Visual / Floating Stamp */}
        <div className="relative min-h-[400px] hidden md:flex md:items-center md:justify-center">
          <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
            <Image
              src="/media/hero-visual.png"
              alt="Abstract Data"
              fill
              className="object-contain"
            />
          </div>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="relative z-10"
          >
            <VerificationStamp state="valid" className="scale-150" />
          </motion.div>

          {/* Floating UI Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0, y: [0, -20, 0] }}
            transition={{
              opacity: { delay: 1.5 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-10 right-10 bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-xl w-[200px]"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <span className="text-xs font-mono text-green-400">
                C2PA SIGNED
              </span>
            </div>
            <div className="h-1 w-full bg-white/20 rounded overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80%" }}
                transition={{ delay: 2, duration: 1.5 }}
                className="h-full bg-accent"
              ></motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0, y: [0, 20, 0] }}
            transition={{
              opacity: { delay: 1.7 },
              y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 },
            }}
            className="absolute bottom-10 left-10 bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-xl w-[200px]"
          >
            <div className="text-xs text-gray-400 mb-1">Reality Anchor</div>
            <div className="text-sm text-white font-mono">GPS: 48.8566° N</div>
            <div className="text-sm text-white font-mono">
              TIME: {new Date().toLocaleTimeString()}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
      </motion.div>
    </section>
  );
}
