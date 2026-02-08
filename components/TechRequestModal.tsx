"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiSend } from "react-icons/fi";
import { useState } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TechRequestModal({ isOpen, onClose }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white dark:bg-primary-900 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl overflow-hidden"
          >
            {/* Glass effect bg for modal itself */}
            <div className="absolute inset-0 bg-primary dark:bg-primary opacity-95"></div>

            <div className="relative z-10">
              <button
                onClick={onClose}
                className="absolute top-0 right-0 p-2 text-gray-400 hover:text-white transition-colors"
              >
                <FiX size={24} />
              </button>

              <h3 className="text-2xl font-bold font-heading text-white mb-2">
                Request Technology Overview
              </h3>
              <p className="text-gray-400 mb-8 text-sm">
                To receive detailed technical specifications and the whitepaper,
                please contact us directly.
              </p>

              <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center">
                <p className="text-gray-400 mb-2 text-xs uppercase tracking-widest font-semibold">
                  Direct Email
                </p>
                <a
                  href="mailto:peterkrulis@proton.me"
                  className="text-xl md:text-2xl font-bold text-accent hover:text-white transition-colors block break-all"
                >
                  peterkrulis@proton.me
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-center">
                <button
                  onClick={() =>
                    (window.location.href = "mailto:peterkrulis@proton.me")
                  }
                  className="w-full py-3 bg-accent text-primary font-bold rounded-lg hover:bg-white hover:text-primary transition-colors flex items-center justify-center gap-2"
                >
                  Open Email Client <FiSend />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
