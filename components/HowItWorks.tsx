"use client";

import { motion, Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const steps = [
  {
    icon: "👆",
    title: "Swipe",
    description: "Browse adorable rescue dogs near you. Right for love, left for later.",
  },
  {
    icon: "💕",
    title: "Match",
    description: "Connect instantly with local shelters when you find your perfect pup.",
  },
  {
    icon: "🏡",
    title: "Meet",
    description: "Schedule a visit, fall in love in person, and take your new bestie home.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const reducedCardVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4 },
  },
};

const arrowVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      delay: 0.3,
    },
  },
};

export default function HowItWorks() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-surface-100">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="fluid-h2 font-outfit font-bold text-dark-800">
            How It Works
          </h2>
          <p className="fluid-body text-dark-300 mt-3 max-w-md mx-auto">
            Three simple steps to finding your forever friend
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6 lg:gap-4 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step, i) => (
            <div key={step.title} className="flex items-start lg:items-center gap-0">
              <motion.div
                variants={prefersReduced ? reducedCardVariants : cardVariants}
                className="flex-1 bg-white rounded-card p-8 md:p-10 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-5xl mb-5">{step.icon}</div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-100 text-brand-600 font-outfit font-bold text-sm mb-4">
                  {i + 1}
                </div>
                <h3 className="fluid-h3 font-outfit font-bold text-dark-800 mb-2">
                  {step.title}
                </h3>
                <p className="fluid-small text-dark-300 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>

              {/* Connecting arrow (desktop only) */}
              {i < steps.length - 1 && (
                <motion.div
                  className="hidden lg:flex items-center justify-center w-12 flex-shrink-0"
                  variants={arrowVariants}
                  style={{ originX: 0 }}
                >
                  <svg
                    width="40"
                    height="16"
                    viewBox="0 0 40 16"
                    fill="none"
                    className="text-brand-300"
                  >
                    <path
                      d="M0 8h36M30 2l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
