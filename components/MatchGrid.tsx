"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const matchDogs = [
  {
    name: "Buddy",
    bio: "Will trade belly rubs for eternal loyalty 🎾",
    image: "/dogs/buddy.jpg",
  },
  {
    name: "Luna",
    bio: "Professional couch cuddler since 2022 🛋️",
    image: "/dogs/luna.jpg",
  },
  {
    name: "Mochi",
    bio: "Tiny but mighty. Fear the mailman 📬",
    image: "/dogs/mochi.jpg",
  },
  {
    name: "Charlie",
    bio: "101 spots, 1 giant heart 🖤",
    image: "/dogs/charlie.jpg",
  },
  {
    name: "Ziggy",
    bio: "Two eyes, twice the love 👁️👁️",
    image: "/dogs/ziggy.jpg",
  },
  {
    name: "Rosie",
    bio: "Expert napper, aspiring treat connoisseur 🍖",
    image: "/dogs/rosie.jpg",
  },
  {
    name: "Buddy",
    bio: "Golden hour? More like golden retriever hour ☀️",
    image: "/dogs/buddy.jpg",
  },
  {
    name: "Luna",
    bio: "Border collie brains, puppy dog eyes 🧠",
    image: "/dogs/luna.jpg",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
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

export default function MatchGrid() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 md:py-28 bg-surface-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="fluid-h2 font-outfit font-bold text-dark-800">
            Featured Pups
          </h2>
          <p className="fluid-body text-dark-300 mt-3 max-w-md mx-auto">
            A few of the amazing dogs looking for their forever homes
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {matchDogs.map((dog, i) => (
            <motion.div
              key={`${dog.name}-${i}`}
              variants={prefersReduced ? reducedCardVariants : cardVariants}
              className="group relative rounded-card overflow-hidden bg-white shadow-sm hover:shadow-lg transition-all duration-300"
              whileHover={prefersReduced ? {} : { y: -6 }}
            >
              <div className="relative w-full aspect-square overflow-hidden">
                <Image
                  src={dog.image}
                  alt={dog.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Hover overlay — visible by default on mobile */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <motion.button
                    data-interactive
                    className="px-4 py-2 bg-brand-500 text-white font-outfit font-semibold text-sm rounded-full self-start shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Meet Me 💕
                  </motion.button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-outfit font-bold text-dark-800">
                  {dog.name}
                </h3>
                <p className="text-dark-300 text-sm mt-1">{dog.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
