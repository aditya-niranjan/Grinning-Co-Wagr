"use client";

import { motion, useMotionValue, useTransform, animate, PanInfo, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, useCallback, useRef } from "react";
import AnimatedText from "@/components/AnimatedText";
import { useMagneticHover } from "@/hooks/useMagneticHover";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ─── Dog Profiles Data ─── */
interface DogProfile {
  id: number;
  name: string;
  age: string;
  breed: string;
  distance: string;
  image: string;
  bio: string;
  tag: string;
}

const initialDogs: DogProfile[] = [
  {
    id: 1,
    name: "Buddy",
    age: "2 yrs",
    breed: "Golden Retriever",
    distance: "1.2 mi away",
    image: "/dogs/buddy.jpg",
    bio: "Certified tennis ball enthusiast. Will trade endless belly rubs for eternal loyalty & adventure.",
    tag: "High Energy ⚡",
  },
  {
    id: 2,
    name: "Luna",
    age: "3 yrs",
    breed: "Border Collie",
    distance: "0.8 mi away",
    image: "/dogs/luna.jpg",
    bio: "Professional couch cuddler & agility champ. Fluent in puppy eyes and spontaneous zoomies.",
    tag: "Super Smart 🧠",
  },
  {
    id: 3,
    name: "Mochi",
    age: "1 yr",
    breed: "French Bulldog",
    distance: "2.1 mi away",
    image: "/dogs/mochi.jpg",
    bio: "Tiny but mighty! Expert snorer, loves squeaky toys, and will guard you from suspicious mailmen.",
    tag: "Couch Potato 🛋️",
  },
  {
    id: 4,
    name: "Charlie",
    age: "4 yrs",
    breed: "Dalmatian",
    distance: "1.5 mi away",
    image: "/dogs/charlie.jpg",
    bio: "101 spots, 1 giant heart. Gentle gentleman who loves park strolls and morning snuggles.",
    tag: "Gentle Soul 🤍",
  },
  {
    id: 5,
    name: "Ziggy",
    age: "2 yrs",
    breed: "Husky Mix",
    distance: "3.2 mi away",
    image: "/dogs/ziggy.jpg",
    bio: "Two different colored eyes, double the love! Always ready for hiking trails and snow days.",
    tag: "Adventure Ready 🌲",
  },
  {
    id: 6,
    name: "Rosie",
    age: "5 yrs",
    breed: "Beagle",
    distance: "0.5 mi away",
    image: "/dogs/rosie.jpg",
    bio: "Can sniff out treats from a mile away. Sweetest companion looking for a cozy sunny spot.",
    tag: "Snack Lover 🍖",
  },
];

/* ─── Floating paws ─── */
function FloatingPaws() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="absolute text-brand-400 floating-paw select-none"
          style={{
            left: `${8 + i * 16}%`,
            fontSize: 15 + i * 2.5,
            opacity: 0.035 + i * 0.008,
            animationDelay: `${i * 3}s`,
            animationDuration: `${20 + i * 2}s`,
          }}
        >
          🐾
        </div>
      ))}
    </div>
  );
}

/* ─── Clean Header (In natural document flow, zero collision) ─── */
function Header() {
  return (
    <header className="relative z-30 w-full bg-surface-100 border-b border-surface-200/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between h-16 sm:h-20">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-500 to-brand-400 flex items-center justify-center shadow-md shadow-brand-500/20">
            <span className="text-white text-xl">🐾</span>
          </div>
          <div>
            <span className="font-outfit font-extrabold text-2xl text-dark-800 tracking-tight leading-none block">
              Wagr
            </span>
            <span className="text-[10px] text-brand-500 font-bold tracking-widest uppercase">
              Rescue Match
            </span>
          </div>
        </div>

        {/* Center Live Indicator */}
        <div className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-100 text-xs font-semibold text-dark-800 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Shelter Network Active</span>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block text-xs font-semibold text-dark-300">
            100% Free Adoption
          </span>
          <div className="px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full text-brand-700 text-xs font-bold">
            ❤️ Matchmaking Live
          </div>
        </div>
      </div>
    </header>
  );
}

/* ─── Interactive Card Component ─── */
function InteractiveCard({
  dog,
  isTop,
  stackIndex,
  onSwipe,
  onLike,
}: {
  dog: DogProfile;
  isTop: boolean;
  stackIndex: number;
  onSwipe: (direction: "left" | "right") => void;
  onLike: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  const rotate = useTransform(x, [-240, 0, 240], [-12, 0, 12]);
  const likeOpacity = useTransform(x, [15, 80, 160], [0, 0.75, 1]);
  const passOpacity = useTransform(x, [-160, -80, -15], [1, 0.75, 0]);

  const scale = 1 - stackIndex * 0.04;
  const yOffset = stackIndex * 8;

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      const cardWidth = cardRef.current?.offsetWidth || 320;
      const threshold = cardWidth * 0.25;

      if (info.offset.x > threshold) {
        animate(x, 700, {
          duration: 0.3,
          ease: "easeIn",
          onComplete: () => {
            onLike();
            onSwipe("right");
          },
        });
      } else if (info.offset.x < -threshold) {
        animate(x, -700, {
          duration: 0.3,
          ease: "easeIn",
          onComplete: () => {
            onSwipe("left");
          },
        });
      } else {
        animate(x, 0, { type: "spring", stiffness: 450, damping: 28 });
      }
    },
    [x, onSwipe, onLike]
  );

  if (!isTop) {
    return (
      <motion.div
        className="absolute inset-0 select-none pointer-events-none"
        animate={{
          scale,
          y: yOffset,
          rotate: stackIndex === 1 ? 2 : -2,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        style={{ zIndex: 10 - stackIndex }}
      >
        <div className="w-full h-full rounded-card overflow-hidden bg-white shadow-md border border-surface-200">
          <div className="relative w-full h-[62%]">
            <Image
              src={dog.image}
              alt={dog.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 380px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <div className="p-4 pt-2.5">
            <div className="flex items-center gap-2">
              <h3 className="font-outfit font-bold text-lg text-dark-800">{dog.name}</h3>
              <span className="text-dark-300 font-medium text-xs">{dog.age}</span>
            </div>
            <p className="text-[11px] text-brand-500 font-semibold uppercase">{dog.breed}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      className="absolute inset-0 touch-none select-none cursor-grab active:cursor-grabbing"
      style={{
        x,
        rotate: prefersReduced ? 0 : rotate,
        zIndex: 20,
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
    >
      <div className="relative w-full h-full rounded-card overflow-hidden bg-white shadow-2xl shadow-dark-900/15 border border-white flex flex-col">
        {/* Like Stamp Overlay */}
        <motion.div
          className="absolute top-4 left-4 z-40 pointer-events-none"
          style={{ opacity: likeOpacity }}
        >
          <div className="border-3 sm:border-4 border-emerald-500 text-emerald-600 bg-emerald-50/95 font-outfit font-black text-xl sm:text-2xl px-3 py-1 rounded-xl -rotate-12 shadow-lg tracking-wider">
            MATCH 💚
          </div>
        </motion.div>

        {/* Pass Stamp Overlay */}
        <motion.div
          className="absolute top-4 right-4 z-40 pointer-events-none"
          style={{ opacity: passOpacity }}
        >
          <div className="border-3 sm:border-4 border-rose-500 text-rose-600 bg-rose-50/95 font-outfit font-black text-xl sm:text-2xl px-3 py-1 rounded-xl rotate-12 shadow-lg tracking-wider">
            PASS ✖
          </div>
        </motion.div>

        {/* Dog Image Section */}
        <div className="relative w-full h-[60%] sm:h-[63%] overflow-hidden bg-surface-200 flex-shrink-0">
          <Image
            src={dog.image}
            alt={dog.name}
            fill
            className="object-cover pointer-events-none"
            priority
            sizes="(max-width: 768px) 90vw, 380px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/70 via-transparent to-black/10" />

          {/* Badge Tag */}
          <div className="absolute bottom-2.5 left-3">
            <span className="px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-dark-800 text-[11px] font-bold shadow-sm">
              {dog.tag}
            </span>
          </div>

          <div className="absolute bottom-2.5 right-3 flex items-center gap-1 bg-dark-900/70 backdrop-blur-md px-2 py-0.5 rounded-full text-white text-[11px] font-medium">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#FF6B6B">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            {dog.distance}
          </div>
        </div>

        {/* Bio Section */}
        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-outfit font-extrabold text-xl text-dark-800">
                {dog.name}
              </h3>
              <span className="text-dark-300 font-semibold text-sm">{dog.age}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 ml-1 animate-pulse" />
            </div>
            <p className="text-[11px] text-brand-500 font-bold tracking-wider uppercase">
              {dog.breed}
            </p>
            <p className="text-dark-300 text-xs mt-1 leading-snug line-clamp-2">
              {dog.bio}
            </p>
          </div>

          <div className="text-[10px] text-dark-200 font-semibold flex items-center justify-between pt-1.5 border-t border-surface-200">
            <span>👈 Left to Pass</span>
            <span className="text-brand-500">Right to Match 👉</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Animated Counter ─── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const duration = 1600;
    let rafId: number;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
      if (progress < 1) rafId = requestAnimationFrame(step);
    };

    const timer = setTimeout(() => {
      rafId = requestAnimationFrame(step);
    }, 400);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [target, suffix]);

  return <span ref={spanRef}>0{suffix}</span>;
}

/* ─── MAIN HERO ─── */
export default function Hero() {
  const { ref: btnRef, x: btnX, y: btnY } = useMagneticHover(0.35);
  const prefersReduced = useReducedMotion();
  
  const [deck] = useState<DogProfile[]>(initialDogs);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matchedDog, setMatchedDog] = useState<DogProfile | null>(null);
  const [showHeartPop, setShowHeartPop] = useState(false);
  const [likedCount, setLikedCount] = useState(0);

  const isDeckEmpty = currentIndex >= deck.length;
  const visibleCards = deck.slice(currentIndex, currentIndex + 3);

  const triggerLike = useCallback(() => {
    const dog = deck[currentIndex];
    if (dog) {
      setLikedCount((c) => c + 1);
      setMatchedDog(dog);
      setShowHeartPop(true);
      setTimeout(() => {
        setShowHeartPop(false);
      }, 1200);
      setTimeout(() => {
        setMatchedDog(null);
      }, 3500);
    }
  }, [deck, currentIndex]);

  const handleSwipe = useCallback((direction: "left" | "right") => {
    if (direction === "right") {
      triggerLike();
    }
    setCurrentIndex((prev) => prev + 1);
  }, [triggerLike]);

  const handleButtonAction = useCallback((direction: "left" | "right") => {
    if (isDeckEmpty) return;
    if (direction === "right") {
      triggerLike();
    }
    setCurrentIndex((prev) => prev + 1);
  }, [isDeckEmpty, triggerLike]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setMatchedDog(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface-100">
      {/* Header in normal flow (Never overlaps) */}
      <Header />

      {/* Main Hero Viewport Area */}
      <section className="relative flex-1 flex items-center justify-center overflow-hidden py-8 sm:py-10 lg:py-12">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-[10%] -left-[10%] w-[55vw] h-[55vw] max-w-[750px] max-h-[750px] rounded-full opacity-[0.10] animate-blob will-change-transform"
            style={{ background: "radial-gradient(circle, #FF6B6B 0%, #FF8E8E 40%, transparent 70%)" }}
          />
          <div
            className="absolute -bottom-[15%] -right-[15%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full opacity-[0.08] animate-blob-reverse will-change-transform"
            style={{ background: "radial-gradient(circle, #A78BFA 0%, #C4B5FD 40%, transparent 70%)" }}
          />
          <div
            className="absolute top-[30%] right-[30%] w-[25vw] h-[25vw] max-w-[350px] max-h-[350px] rounded-full opacity-[0.05] animate-blob will-change-transform"
            style={{ background: "radial-gradient(circle, #FCD34D 0%, #FBBF24 35%, transparent 65%)", animationDelay: "-6s" }}
          />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, #1A1A2E 1px, transparent 0)",
              backgroundSize: "36px 36px",
            }}
          />
        </div>

        {/* Floating paws */}
        {!prefersReduced && <FloatingPaws />}

        {/* Center Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
            
            {/* Left Content Side */}
            <div className="lg:col-span-7 text-center lg:text-left">
              {/* Liked count badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-brand-200/80 shadow-sm mb-4">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-brand-700">
                  {likedCount > 0 ? `You matched with ${likedCount} rescue dog${likedCount > 1 ? "s" : ""}! 🐾` : "Swipe right on your favorite rescue pups"}
                </span>
              </div>

              {/* Headline */}
              <AnimatedText
                text="Swipe Right on Your Soulmutt"
                as="h1"
                className="fluid-h1 font-outfit font-black leading-[1.04] tracking-tight text-dark-800"
                staggerDelay={0.06}
              />

              {/* Subtitle */}
              <motion.p
                className="fluid-body text-dark-300 mt-4 md:mt-5 leading-relaxed max-w-xl mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 15 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                Your next loyal companion is waiting at a local shelter. Swipe right on profiles to match, 
                chat with rescue volunteers, and schedule a playdate today.
              </motion.p>

              {/* CTAs */}
              <motion.div
                className="mt-7 flex flex-col sm:flex-row items-center gap-4 lg:justify-start justify-center"
                initial={{ opacity: 0, y: 15 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <motion.button
                  ref={btnRef as React.Ref<HTMLButtonElement>}
                  data-interactive
                  onClick={() => handleButtonAction("right")}
                  className="relative inline-flex items-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-4 bg-gradient-to-r from-brand-500 to-brand-600 text-white font-outfit font-bold text-base sm:text-lg rounded-full shadow-xl shadow-brand-500/30 hover:shadow-2xl hover:shadow-brand-500/40 transition-all duration-300 active:scale-95 overflow-hidden group"
                  style={{ x: btnX, y: btnY }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  <span className="text-xl">❤️</span>
                  <span className="relative">Swipe Right Now</span>
                  <svg className="relative" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </motion.button>

                <motion.button
                  data-interactive
                  onClick={() => handleButtonAction("left")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 sm:py-4 bg-white hover:bg-surface-50 text-dark-400 font-outfit font-semibold text-sm sm:text-base rounded-full border border-dark-100/70 shadow-sm hover:text-dark-800 transition-all active:scale-95"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Pass Card</span>
                  <span className="text-xs bg-surface-200 px-2 py-0.5 rounded-full text-dark-300">✕</span>
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="mt-8 pt-6 border-t border-dark-100/40 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 15 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
              >
                {[
                  { label: "Happy Matches", value: 12450, suffix: "+" },
                  { label: "Shelter Partners", value: 420, suffix: "+" },
                  { label: "Adoption Rate", value: 98, suffix: "%" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <p className="font-outfit font-extrabold text-2xl sm:text-3xl text-dark-800 tracking-tight">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-[11px] sm:text-xs text-dark-300 font-medium tracking-wide mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Card Deck Column */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center w-full max-w-[340px] sm:max-w-[370px] mx-auto mt-2 lg:mt-0">
              
              {/* Card Stack Container (Restricted height to fit perfectly) */}
              <div className="relative w-full aspect-[3/4.2] max-h-[480px]">
                
                {/* Glow behind card */}
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-400/20 to-purple-400/20 blur-xl animate-pulse-slow pointer-events-none" />

                <AnimatePresence mode="popLayout">
                  {isDeckEmpty ? (
                    <motion.div
                      key="empty-deck"
                      className="absolute inset-0 rounded-card bg-white shadow-2xl p-6 flex flex-col items-center justify-center text-center border border-surface-200"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 220, damping: 20 }}
                    >
                      <div className="w-14 h-14 rounded-full bg-brand-50 flex items-center justify-center text-2xl mb-3 shadow-inner">
                        🎉
                      </div>
                      <h3 className="font-outfit font-extrabold text-xl text-dark-800">
                        You&apos;ve Seen All Pups!
                      </h3>
                      <p className="text-dark-300 text-xs sm:text-sm mt-2 mb-5 leading-relaxed">
                        You matched with <span className="font-bold text-brand-600">{likedCount}</span> dogs. Ready for another round?
                      </p>
                      <motion.button
                        data-interactive
                        onClick={handleRestart}
                        className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-outfit font-bold text-sm rounded-full shadow-lg shadow-brand-500/25 active:scale-95 transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Reset Deck 🐾
                      </motion.button>
                    </motion.div>
                  ) : (
                    visibleCards
                      .map((dog, i) => (
                        <InteractiveCard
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

                {/* Heart Pop Celebration Effect */}
                <AnimatePresence>
                  {showHeartPop && (
                    <motion.div
                      className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none"
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1.3 }}
                      exit={{ opacity: 0, scale: 2 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      <span className="text-7xl sm:text-8xl drop-shadow-2xl">💖</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons below Card Deck */}
              {!isDeckEmpty && (
                <div className="flex items-center justify-center gap-5 mt-4 sm:mt-5 w-full">
                  {/* Pass Button */}
                  <motion.button
                    data-interactive
                    onClick={() => handleButtonAction("left")}
                    className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-white shadow-lg border border-surface-200 flex items-center justify-center text-dark-300 hover:text-rose-500 hover:border-rose-200 transition-all active:scale-90"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Pass dog"
                    title="Pass (Swipe Left)"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </motion.button>

                  {/* Super Like / Star Button */}
                  <motion.button
                    data-interactive
                    onClick={() => handleButtonAction("right")}
                    className="w-10 h-10 rounded-full bg-white shadow-md border border-surface-200 flex items-center justify-center text-amber-500 hover:scale-110 active:scale-90 transition-all"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Super Like"
                    title="Super Like!"
                  >
                    <span className="text-base">⭐</span>
                  </motion.button>

                  {/* Match / Like Button */}
                  <motion.button
                    data-interactive
                    onClick={() => handleButtonAction("right")}
                    className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-to-tr from-brand-600 via-brand-500 to-brand-400 shadow-lg shadow-brand-500/30 flex items-center justify-center text-white hover:shadow-xl transition-all active:scale-90"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Like dog"
                    title="Match (Swipe Right)"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </motion.button>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Clean Match Notification Toast (Fixed Top-Right) */}
        <AnimatePresence>
          {matchedDog && (
            <motion.div
              className="fixed top-5 right-5 z-50 max-w-xs sm:max-w-sm pointer-events-auto shadow-2xl"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
            >
              <div className="bg-white rounded-2xl shadow-2xl p-3 flex items-center gap-3 border-2 border-brand-200">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-brand-400 ring-offset-1">
                  <Image
                    src={matchedDog.image}
                    alt={matchedDog.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div className="flex-1 min-w-0 pr-1">
                  <p className="font-outfit font-extrabold text-xs sm:text-sm text-dark-800 truncate">
                    It&apos;s a Match with {matchedDog.name}! 🐾
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-brand-600 font-medium truncate">
                    Shelter notified & ready to connect
                  </p>
                </div>
                <button
                  onClick={() => setMatchedDog(null)}
                  className="text-dark-200 hover:text-dark-800 text-xs p-1"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
