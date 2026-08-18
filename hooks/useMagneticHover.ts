"use client";

import { useRef, useEffect, useSyncExternalStore, RefObject } from "react";
import { useMotionValue, useSpring, MotionValue } from "framer-motion";

interface MagneticHoverResult {
  ref: RefObject<HTMLElement | null>;
  x: MotionValue<number>;
  y: MotionValue<number>;
}

function subscribeHover(callback: () => void) {
  const mql = window.matchMedia("(hover: hover) and (pointer: fine)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getHoverSnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getHoverServerSnapshot() {
  return false;
}

export function useMagneticHover(strength: number = 0.3): MagneticHoverResult {
  const ref = useRef<HTMLElement | null>(null);
  const hasHover = useSyncExternalStore(subscribeHover, getHoverSnapshot, getHoverServerSnapshot);
  
  const xRaw = useMotionValue(0);
  const yRaw = useMotionValue(0);
  const x = useSpring(xRaw, { stiffness: 300, damping: 20 });
  const y = useSpring(yRaw, { stiffness: 300, damping: 20 });

  useEffect(() => {
    if (!hasHover || !ref.current) return;

    const el = ref.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) * strength;
      const dy = (e.clientY - centerY) * strength;
      xRaw.set(dx);
      yRaw.set(dy);
    };

    const handleMouseLeave = () => {
      xRaw.set(0);
      yRaw.set(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasHover, strength, xRaw, yRaw]);

  return { ref, x, y };
}
