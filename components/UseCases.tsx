"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import {
  FiCamera,
  FiTrendingUp,
  FiFileText,
  FiShield,
  FiGlobe,
} from "react-icons/fi";

const cases = [
  {
    title: "Journalism",
    icon: <FiGlobe />,
    desc: "Protect editorial integrity and prove footage is unaltered.",
    img: "/media/usecase-journalism.png",
  },
  {
    title: "Content Creators",
    icon: <FiCamera />,
    desc: "Build trust and protect your brand from deepfake impersonation.",
    img: "/media/usecase-creators.png",
  },
  {
    title: "Legal Evidence",
    icon: <FiFileText />,
    desc: "Create tamper-evident records for legal proceedings.",
    img: "/media/usecase-legal.png",
  },
  {
    title: "Corporate",
    icon: <FiTrendingUp />,
    desc: "Secure investor communications and earnings calls.",
    img: "/media/usecase-corporate.png",
  },
  {
    title: "Government",
    icon: <FiShield />,
    desc: "Verify official communications and protect democratic processes.",
    img: "/media/usecase-govt.png",
  },
];

export default function UseCases() {
  const scrollRef = useRef(null);

  return (
    <section id="use-cases" className="py-20 bg-white dark:bg-black/20">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold font-heading text-primary dark:text-white">
            Use Cases
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Where trust matters most.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto pb-8 hide-scrollbar" ref={scrollRef}>
        <div className="flex px-6 space-x-6 w-max">
          {cases.map((useCase, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="min-w-[300px] md:min-w-[350px] rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 shadow-lg overflow-hidden h-[450px] flex flex-col"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={useCase.img}
                  alt={useCase.title}
                  fill
                  className="object-cover transition-transform hover:scale-105 duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-6 w-12 h-12 rounded-lg bg-white/10 backdrop-blur-md text-accent flex items-center justify-center text-2xl border border-white/20">
                  {useCase.icon}
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between bg-gradient-to-br from-gray-50 to-white dark:from-transparent dark:to-transparent">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {useCase.desc}
                  </p>
                </div>
                <div className="w-full h-1 bg-gray-200 dark:bg-white/10 rounded overflow-hidden mt-6">
                  <div className="h-full bg-accent w-1/3"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
