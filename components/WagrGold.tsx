"use client";

import { motion } from "framer-motion";
import { useMagneticHover } from "@/hooks/useMagneticHover";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const features = [
  { icon: "♾️", text: "Unlimited Belly Rub Previews" },
  { icon: "⚡", text: "Priority Zoomies Sessions" },
  { icon: "👀", text: "See Who Sniffed You First" },
  { icon: "🏆", text: "VIP Dog Park Access" },
];

export default function WagrGold() {
  const { ref: btnRef, x: btnX, y: btnY } = useMagneticHover(0.3);
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Dark background with crossfade */}
      <motion.div
        className="absolute inset-0 bg-dark-800"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      />

      {/* Decorative glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.06]"
          style={{
            background:
              "radial-gradient(circle, #FFD700 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="fluid-h2 font-outfit font-bold text-white">
            Wagr Gold ✨
          </h2>
          <p className="fluid-body text-dark-100 mt-3 max-w-md mx-auto">
            Because your future best friend deserves the premium treatment
          </p>
        </motion.div>

        {/* Pricing card */}
        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div
            className="relative rounded-card p-[2px] animate-shimmer"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #FFD700, #FFA500, #FFD700, #FFE566, #FFD700)",
              backgroundSize: "300% 300%",
            }}
          >
            <div className="bg-dark-700 rounded-[calc(1.25rem-2px)] p-8 md:p-10">
              {/* Price */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-1 mb-2">
                  <span className="text-gold-400 font-outfit font-bold text-4xl">
                    $9.99
                  </span>
                  <span className="text-dark-100 text-sm">/month</span>
                </div>
                <p className="text-dark-200 text-sm">
                  Cancel anytime. Paws-itively no commitment.
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {features.map((feature) => (
                  <li
                    key={feature.text}
                    className="flex items-center gap-3"
                  >
                    <span className="text-xl flex-shrink-0">
                      {feature.icon}
                    </span>
                    <span className="text-white font-medium">
                      {feature.text}
                    </span>
                    <svg
                      className="ml-auto text-gold-400 flex-shrink-0"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="text-center">
                <motion.button
                  ref={btnRef as React.Ref<HTMLButtonElement>}
                  data-interactive
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-400 to-gold-500 text-dark-900 font-outfit font-bold text-lg rounded-full shadow-lg shadow-gold-400/30 hover:shadow-xl hover:shadow-gold-400/40 transition-shadow duration-300 active:scale-95"
                  style={{ x: btnX, y: btnY }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Go Gold 🐾
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
