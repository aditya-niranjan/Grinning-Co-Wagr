"use client";

import { motion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";
import { useMagneticHover } from "@/hooks/useMagneticHover";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const socialLinks = [
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "#",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.77a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.2z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { ref: btnRef, x: btnX, y: btnY } = useMagneticHover(0.3);
  const prefersReduced = useReducedMotion();

  return (
    <footer className="bg-surface-100">
      {/* Final CTA */}
      <div className="py-20 md:py-28 text-center max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedText
          text="Your perfect match is one swipe away"
          as="h2"
          className="fluid-h2 font-outfit font-bold text-dark-800 leading-tight"
          staggerDelay={0.08}
        />

        <motion.div
          className="mt-8 md:mt-10"
          initial={{ opacity: 0, y: 15 }}
          whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <motion.a
            href="#swipe-demo"
            ref={btnRef as React.Ref<HTMLAnchorElement>}
            data-interactive
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 text-white font-outfit font-semibold text-lg rounded-full shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/40 transition-shadow duration-300 active:scale-95"
            style={{ x: btnX, y: btnY }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Start Swiping</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>
      </div>

      {/* Footer bar */}
      <motion.div
        className="border-t border-surface-200 py-8 md:py-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <span className="font-outfit font-bold text-xl text-dark-800">
              Wagr
            </span>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                data-interactive
                aria-label={link.name}
                className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-dark-300 hover:text-brand-500 hover:shadow-md transition-all duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>

          {/* Legal */}
          <p className="text-sm text-dark-200 text-center md:text-right">
            © 2024 Wagr. All paws reserved. Made with ❤️ for shelter dogs.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
