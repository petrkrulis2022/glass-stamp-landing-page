"use client";

import { motion } from "framer-motion";
import { FiAlertTriangle, FiEyeOff, FiSlash } from "react-icons/fi";

const problems = [
  {
    icon: <FiSlash className="w-8 h-8" />,
    title: "Creators Unprotected",
    description:
      "Journalists and filmmakers have no way to prove their work is authentic.",
  },
  {
    icon: <FiEyeOff className="w-8 h-8" />,
    title: "Eroding Trust",
    description:
      "73% of audiences have encountered deepfakes without knowing it.",
  },
  {
    icon: <FiAlertTriangle className="w-8 h-8" />,
    title: "Obsolete Security",
    description:
      "Traditional watermarks and metadata are easily stripped or faked by AI.",
  },
];

export default function Problem() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold font-heading mb-4 text-primary dark:text-white">
            The Trust Crisis
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Every day, over 500,000 deepfake videos are created. Trust in
            digital media is collapsing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white dark:bg-white/5 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-white/10 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {problem.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                {problem.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
