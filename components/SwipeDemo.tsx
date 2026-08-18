"use client";

import { useState, useCallback, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  PanInfo,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface DogCard {
  id: number;
  name: string;
  age: string;
  bio: string;
  distance: string;
  image: string;
}

const dogs: DogCard[] = [
  {
    id: 1,
    name: "Luna",
    age: "3 yrs",
    bio: "Professional couch cuddler. Fluent in puppy eyes and zoomies.",
    distance: "0.8 mi",
    image: "/dogs/luna.jpg",
  },
  {
    id: 2,
    name: "Mochi",
    age: "1 yr",
    bio: "Tiny but mighty. Will protect you from the mailman.",
    distance: "2.1 mi",
    image: "/dogs/mochi.jpg",
  },
  {
    id: 3,
    name: "Charlie",
    age: "4 yrs",
    bio: "Spots for days, love for a lifetime. Dalmatian gentleman.",
    distance: "1.5 mi",
    image: "/dogs/charlie.jpg",
  },
  {
    id: 4,
    name: "Ziggy",
    age: "2 yrs",
    bio: "Two different eyes, one giant heart. Adventure buddy ready.",
    distance: "3.2 mi",
    image: "/dogs/ziggy.jpg",
  },
  {
    id: 5,
    name: "Rosie",
    age: "5 yrs",
    bio: "Will sniff out every treat in a 5-mile radius. Expert napper.",
    distance: "0.5 mi",
    image: "/dogs/rosie.jpg",
  },
];

function SwipeCard({
  dog,
  isTop,
  stackIndex,
  onSwipe,
  onLike,
}: {
  dog: DogCard;
  isTop: boolean;
  stackIndex: number;
  onSwipe: (direction: "left" | "right") => void;
  onLike: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  const rotate = useTransform(x, [-300, 0, 300], [-15, 0, 15]);
  const likeOpacity = useTransform(x, [0, 100, 200], [0, 0.5, 1]);
  const passOpacity = useTransform(x, [-200, -100, 0], [1, 0.5, 0]);

  const scale = 1 - stackIndex * 0.05;
  const yOffset = stackIndex * 10;

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      const cardWidth = cardRef.current?.offsetWidth || 300;
      const threshold = cardWidth * 0.35;

      if (Math.abs(info.offset.x) > threshold) {
        const direction = info.offset.x > 0 ? "right" : "left";
        const flyTo = info.offset.x > 0 ? 1500 : -1500;

        animate(x, flyTo, {
          type: "tween",
          duration: 0.4,
          ease: "easeIn",
          onComplete: () => {
            if (direction === "right") onLike();
            onSwipe(direction);
          },
        });
      } else {
        animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
      }
    },
    [x, onSwipe, onLike]
  );

  if (!isTop) {
    return (
      <motion.div
        className="absolute inset-0"
        animate={{
          scale,
          y: yOffset,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        style={{ zIndex: 10 - stackIndex }}
      >
        <div className="w-full h-full rounded-card overflow-hidden bg-white shadow-xl">
          <div className="relative w-full h-[65%]">
            <Image
              src={dog.image}
              alt={dog.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 420px"
            />
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2">
              <h3 className="font-outfit font-bold text-xl text-dark-800">
                {dog.name}
              </h3>
              <span className="text-dark-300 font-medium">{dog.age}</span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      className="absolute inset-0 touch-none"
      style={{
        x,
        rotate: prefersReduced ? 0 : rotate,
        zIndex: 20,
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: "grabbing" }}
    >
      <div className="w-full h-full rounded-card overflow-hidden bg-white shadow-2xl relative">
        {/* Like overlay */}
        <motion.div
          className="absolute inset-0 z-30 flex items-center justify-center bg-green-500/20 rounded-card"
          style={{ opacity: likeOpacity }}
        >
          <div className="border-4 border-green-500 text-green-500 font-outfit font-extrabold text-4xl px-6 py-2 rounded-xl -rotate-12">
            LIKE
          </div>
        </motion.div>

        {/* Pass overlay */}
        <motion.div
          className="absolute inset-0 z-30 flex items-center justify-center bg-red-500/20 rounded-card"
          style={{ opacity: passOpacity }}
        >
          <div className="border-4 border-red-500 text-red-500 font-outfit font-extrabold text-4xl px-6 py-2 rounded-xl rotate-12">
            NOPE
          </div>
        </motion.div>

        <div className="relative w-full h-[65%]">
          <Image
            src={dog.image}
            alt={dog.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 90vw, 420px"
            priority
          />
        </div>
        <div className="p-5">
          <div className="flex items-center gap-2">
            <h3 className="font-outfit font-bold text-xl text-dark-800">
              {dog.name}
            </h3>
            <span className="text-dark-300 font-medium">{dog.age}</span>
            <span className="ml-auto flex items-center gap-1 text-brand-500 text-sm font-medium">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              {dog.distance}
            </span>
          </div>
          <p className="text-dark-200 text-sm mt-1.5 leading-relaxed">
            {dog.bio}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SwipeDemo() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMatch, setShowMatch] = useState(false);
  const [matchedDog, setMatchedDog] = useState<DogCard | null>(null);
  const [showHeart, setShowHeart] = useState(false);
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleCards = dogs.slice(currentIndex, currentIndex + 3);
  const isDeckEmpty = currentIndex >= dogs.length;

  const triggerLike = useCallback(() => {
    const dog = dogs[currentIndex];
    if (dog) {
      setShowHeart(true);
      setMatchedDog(dog);
      setTimeout(() => {
        setShowMatch(true);
      }, 300);
      setTimeout(() => {
        setShowHeart(false);
        setShowMatch(false);
        setMatchedDog(null);
      }, 2000);
    }
  }, [currentIndex]);

  const handleSwipe = useCallback(() => {
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handleButtonSwipe = useCallback(
    (direction: "left" | "right") => {
      if (isDeckEmpty) return;
      if (direction === "right") {
        triggerLike();
      }
      setCurrentIndex((prev) => prev + 1);
    },
    [isDeckEmpty, triggerLike]
  );

  return (
    <section
      id="swipe-demo"
      className="py-20 md:py-28 bg-surface-50 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="fluid-h2 font-outfit font-bold text-dark-800">
            Try It Out
          </h2>
          <p className="fluid-body text-dark-300 mt-3 max-w-md mx-auto">
            Swipe right to like, left to pass — just like the real thing
          </p>
        </motion.div>

        <div className="flex flex-col items-center">
          {/* Card stack */}
          <div
            ref={containerRef}
            className="relative w-full max-w-[320px] sm:max-w-[360px] md:max-w-[400px] lg:max-w-[420px] aspect-[3/4]"
          >
            <AnimatePresence>
              {isDeckEmpty ? (
                <motion.div
                  key="empty"
                  className="absolute inset-0 rounded-card bg-white shadow-xl flex flex-col items-center justify-center text-center p-8"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                  }}
                >
                  <span className="text-6xl mb-4">🐶</span>
                  <h3 className="font-outfit font-bold text-xl text-dark-800 mb-2">
                    You&apos;ve met them all!
                  </h3>
                  <p className="text-dark-300 text-sm mb-6 leading-relaxed">
                    More pups are waiting inside the app. Download Wagr to keep swiping.
                  </p>
                  <motion.button
                    data-interactive
                    className="px-6 py-3 bg-brand-500 text-white font-outfit font-semibold rounded-full shadow-lg shadow-brand-500/25"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentIndex(0)}
                  >
                    Start Over
                  </motion.button>
                </motion.div>
              ) : (
                visibleCards
                  .map((dog, i) => (
                    <SwipeCard
                      key={dog.id}
                      dog={dog}
                      isTop={i === 0}
                      stackIndex={i}
                      onSwipe={handleSwipe}
                      onLike={triggerLike}
                    />
                  ))
                  .reverse()
              )}
            </AnimatePresence>

            {/* Heart pop animation */}
            <AnimatePresence>
              {showHeart && (
                <motion.div
                  className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1.5 }}
                  exit={{ opacity: 0, scale: 2 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <span className="text-7xl drop-shadow-lg">❤️</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action buttons */}
          {!isDeckEmpty && (
            <div className="flex items-center gap-8 mt-8">
              <motion.button
                data-interactive
                className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center text-dark-300 hover:text-red-500 hover:shadow-xl transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleButtonSwipe("left")}
                aria-label="Pass"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </motion.button>

              <motion.button
                data-interactive
                className="w-16 h-16 rounded-full bg-brand-500 shadow-lg shadow-brand-500/30 flex items-center justify-center text-white hover:shadow-xl hover:shadow-brand-500/40 transition-shadow duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleButtonSwipe("right")}
                aria-label="Like"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* Match toast */}
      <AnimatePresence>
        {showMatch && matchedDog && (
          <motion.div
            className="fixed top-6 left-1/2 z-[100] -translate-x-1/2"
            initial={{ opacity: 0, y: -60, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -60, x: "-50%" }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl px-6 py-4 flex items-center gap-4 border border-brand-100">
              <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={matchedDog.image}
                  alt={matchedDog.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="font-outfit font-bold text-dark-800">
                  It&apos;s a Match! 🐾
                </p>
                <p className="text-sm text-dark-300">
                  You and {matchedDog.name} could be soulmates
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
