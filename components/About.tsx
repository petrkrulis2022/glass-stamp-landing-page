"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-black/40">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary dark:text-white">
            Building the Foundation of Digital Trust
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed">
            We&apos;re a European deep-tech startup combining expertise in
            cryptography, computer vision, biometric security, and blockchain
            technology. Our vision is a world where &quot;seeing is
            believing&quot; becomes true again.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {[
            { label: "Founded", val: "2024" },
            { label: "Patents", val: "2 Pending" },
            { label: "Team", val: "12 Experts" },
            { label: "Status", val: "Seed Round" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-6 bg-white dark:bg-white/5 rounded-xl shadow-sm border border-gray-100 dark:border-white/5"
            >
              <div className="text-3xl font-bold text-accent mb-1">
                {stat.val}
              </div>
              <div className="text-sm text-gray-500 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
        >
          <Image
            src="/media/about-bg.png"
            alt="Glassstamp Innovation Lab"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex items-end justify-center p-8">
            <div className="bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/20">
              <span className="text-white font-mono text-xs tracking-widest uppercase">
                Glassstamp Research Center • European Union
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
