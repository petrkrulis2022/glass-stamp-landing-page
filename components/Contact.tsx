"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-white/5"
    >
      <div className="container mx-auto px-6 max-w-xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative w-32 h-32 mx-auto mb-8"
        >
          <Image
            src="/media/logo-icon.png"
            alt="Glassstamp Logo"
            fill
            className="object-contain drop-shadow-2xl"
          />
        </motion.div>

        <h2 className="text-3xl font-bold font-heading mb-8 text-primary dark:text-white">
          Stay Updated
        </h2>
        <div className="bg-primary/5 dark:bg-white/5 p-8 rounded-2xl border border-primary/10 dark:border-white/10">
          <p className="text-gray-500 dark:text-gray-400 mb-2 font-medium tracking-wide uppercase text-sm">
            Direct Contact
          </p>
          <a
            href="mailto:peterkrulis@proton.me"
            className="text-2xl md:text-4xl font-bold text-accent hover:text-cyan-300 transition-colors break-all md:break-normal"
          >
            peterkrulis@proton.me
          </a>
        </div>
      </div>
    </section>
  );
}
