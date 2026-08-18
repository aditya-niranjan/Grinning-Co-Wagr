"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  "12,000+ dogs matched",
  "400+ shelter partners",
  "98% happy tails",
  "50 states covered",
  "4.9★ App Store rating",
  "24/7 adoption support",
];

export default function SocialProof() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const repeatedStats = [...stats, ...stats, ...stats, ...stats];

  return (
    <section
      ref={containerRef}
      className="relative py-5 md:py-6 bg-dark-800 overflow-hidden marquee-container"
    >
      <div
        className={`flex whitespace-nowrap marquee-track ${
          isVisible ? "animate-marquee" : ""
        }`}
        style={{ width: "fit-content" }}
      >
        {repeatedStats.map((stat, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 mx-4 md:mx-6"
          >
            <span className="text-white/90 font-outfit font-semibold text-sm md:text-base tracking-wide">
              {stat}
            </span>
            <span className="text-brand-400 text-lg">🐾</span>
          </span>
        ))}
      </div>
    </section>
  );
}
