"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const testimonials = [
  {
    adopter: "Sarah M.",
    dog: "Max",
    quote:
      "I swiped right on Max expecting nothing. Three weeks later, he was sleeping at the foot of my bed. Best swipe of my life.",
    image: "/dogs/buddy.jpg",
    matchDate: "Matched Jan 2024",
  },
  {
    adopter: "James & Priya K.",
    dog: "Pepper",
    quote:
      "We weren't even looking for a dog. Wagr changed our minds — and our mornings. Pepper greets us with zoomies every day.",
    image: "/dogs/luna.jpg",
    matchDate: "Matched Mar 2024",
  },
  {
    adopter: "Alex T.",
    dog: "Biscuit",
    quote:
      "The shelter said Biscuit was overlooked for months. One swipe and I knew — she was my girl. Thank you, Wagr.",
    image: "/dogs/mochi.jpg",
    matchDate: "Matched Nov 2023",
  },
  {
    adopter: "Morgan R.",
    dog: "Duke",
    quote:
      "I've used actual dating apps with less success. Duke and I matched in under a week. He's a 10/10.",
    image: "/dogs/ziggy.jpg",
    matchDate: "Matched Jun 2024",
  },
  {
    adopter: "Taylor W.",
    dog: "Daisy",
    quote:
      "From shelter kennel to my couch in 5 days. Daisy is living her best life and honestly, so am I.",
    image: "/dogs/rosie.jpg",
    matchDate: "Matched Aug 2024",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const reducedCardVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
};

export default function Testimonials() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-surface-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="fluid-h2 font-outfit font-bold text-dark-800">
            It&apos;s a Match 💕
          </h2>
          <p className="fluid-body text-dark-300 mt-3 max-w-md mx-auto">
            Real stories from real Wagr matches
          </p>
        </motion.div>

        <motion.div
          className="flex gap-5 overflow-x-auto snap-x-mandatory pb-4 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 scrollbar-hide"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={prefersReduced ? reducedCardVariants : cardVariants}
              className="flex-shrink-0 w-[85vw] sm:w-[380px] md:w-[400px] snap-center"
            >
              <div className="bg-white rounded-card p-6 md:p-8 shadow-sm h-full flex flex-col">
                {/* Match header */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-brand-200 ring-offset-2">
                    <Image
                      src={t.image}
                      alt={t.dog}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div>
                    <p className="font-outfit font-bold text-dark-800">
                      {t.adopter}
                    </p>
                    <p className="text-sm text-brand-500 font-medium">
                      {t.matchDate}
                    </p>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-dark-400 leading-relaxed flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Dog tag */}
                <div className="mt-5 pt-4 border-t border-surface-200 flex items-center gap-2">
                  <span className="text-sm text-dark-300">Adopted:</span>
                  <span className="text-sm font-outfit font-semibold text-dark-800">
                    {t.dog}
                  </span>
                  <span className="ml-auto text-lg">🐾</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
