"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";

interface MenuLinkProps {
  label: string;
  onClick: () => void;
  isOpen: boolean;
  index: number;
}

const menuItems = [
  { label: "Home", target: "top" },
  { label: "Works", target: "works" },
  { label: "Contact", target: "footer" },
];

const menuEase = [0.22, 1, 0.36, 1] as const;

// Staggered letter-rolling character component on hover
function MenuLink({ label, onClick, isOpen, index }: MenuLinkProps) {
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimer = useRef<NodeJS.Timeout | null>(null);
  const chars = label.split("");
  const duration = 30 * chars.length + 300;

  const handleMouseEnter = useCallback(() => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    if (!isHovered) {
      setIsHovered(true);
      // Keeps the hover state active for the duration of the roll cycle
      hoverTimer.current = setTimeout(() => {
        setIsHovered(false);
      }, duration);
    }
  }, [isHovered, duration]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="text-[#f7f1ed] text-[24px] uppercase leading-none overflow-hidden"
      style={{ fontFamily: "var(--font-trobika), sans-serif", letterSpacing: "-0.03em", height: "1em" }}
      animate={{ opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.4, delay: isOpen ? 0.4 + 0.08 * index : 0, ease: menuEase }}
    >
      <div className="flex justify-center">
        {chars.map((char, charIdx) => (
          <span key={charIdx} className="inline-block overflow-hidden" style={{ height: "1em" }}>
            <span
              className="flex flex-col"
              style={{
                transitionProperty: "transform",
                transitionDuration: isHovered ? "800ms" : "0ms",
                transitionDelay: isHovered ? `${30 * charIdx}ms` : "0ms",
                transform: isHovered ? "translateY(-50%)" : "translateY(0%)",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <span className="block" style={{ height: "1em", lineHeight: "1em" }}>
                {char}
              </span>
              <span className="block" style={{ height: "1em", lineHeight: "1em" }} aria-hidden={true}>
                {char}
              </span>
            </span>
          </span>
        ))}
      </div>
    </motion.button>
  );
}

export default function FloatingMenu() {
  const lenis = useLenis();
  const [isFooterIntersecting, setIsFooterIntersecting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasPlayedIntro, setHasPlayedIntro] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // IntersectionObserver to hide button when footer is visible
  useEffect(() => {
    const footer = document.getElementById("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterIntersecting(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  // Close menu if clicked outside
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleScrollTo = (target: string) => {
    setIsOpen(false);
    if (!lenis) {
      if (target === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (target === "top") {
      lenis.scrollTo(0, { duration: 2 });
    } else {
      const el = document.getElementById(target);
      if (el) lenis.scrollTo(el, { duration: 2 });
    }
  };

  const activeColor = "#f7f1ed";

  return (
    <motion.div
      ref={menuRef}
      className="fixed bottom-10 left-1/2 z-[100]"
      style={{ x: "-50%", pointerEvents: isFooterIntersecting && !isOpen ? "none" : "auto" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{
        // Hide button when footer is in viewport and menu is not open
        opacity: isFooterIntersecting && !isOpen ? 0 : 1,
        y: isFooterIntersecting && !isOpen ? 20 : 0,
      }}
      transition={{ duration: 0.4, delay: hasPlayedIntro ? 0 : 2.8, ease: menuEase }}
      onAnimationComplete={() => {
        if (!hasPlayedIntro) setHasPlayedIntro(true);
      }}
    >
      <motion.div
        className="relative overflow-hidden flex flex-col"
        onClick={() => {
          if (!isOpen) setIsOpen(true);
        }}
        style={{
          fontFamily: "var(--font-aeonik), sans-serif",
          letterSpacing: "-0.02em",
          cursor: isOpen ? "default" : "pointer",
        }}
        animate={{
          width: isOpen ? 280 : 150,
          height: isOpen ? 260 : 48,
          borderRadius: isOpen ? 32 : 72,
          scale: 1,
        }}
        whileHover={isOpen ? undefined : { scale: 1.05 }}
        transition={{
          duration: 0.8,
          ease: menuEase,
          height: { duration: isOpen ? 0.8 : 0.15 },
          scale: { duration: 0.25, ease: menuEase },
        }}
      >
        {/* Dynamic Background */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at 55% 45%, #a65f1c 0%, #96571a 25%, #81410c 50%, #5b2804 75%, #3a1802 100%)",
            borderWidth: 1,
            borderStyle: "solid",
            borderColor: "#a65f1c",
            borderRadius: "inherit",
          }}
        />

        {/* Circular black background clip that rises up when open */}
        <motion.div
          className="absolute left-1/2 bg-[#242424]"
          style={{ width: "200%", height: "200%", borderRadius: "50%", x: "-50%" }}
          animate={{ bottom: isOpen ? "-20%" : "-200%" }}
          transition={{ duration: 0.8, ease: menuEase, delay: isOpen ? 0.1 : 0 }}
        />

        {/* Dynamic Nav Items */}
        <div
          className="relative z-10 flex flex-col gap-6 items-center justify-center"
          style={{
            pointerEvents: isOpen ? "auto" : "none",
            opacity: isOpen ? 1 : 0,
            flex: isOpen ? 1 : 0,
            overflow: "hidden",
          }}
        >
          {menuItems.map((item, idx) => (
            <MenuLink
              key={item.label}
              label={item.label}
              onClick={() => handleScrollTo(item.target)}
              isOpen={isOpen}
              index={idx}
            />
          ))}
        </div>

        {/* Trigger Bar (Text and Icon) */}
        <motion.div
          className="relative z-10 flex items-center justify-between w-full shrink-0 cursor-pointer"
          onClick={() => isOpen && setIsOpen(false)}
          animate={{
            paddingLeft: isOpen ? 24 : 20,
            paddingRight: isOpen ? 24 : 20,
            paddingBottom: isOpen ? 24 : 0,
            height: 48,
          }}
          transition={{ duration: 0.8, ease: menuEase }}
          style={{ alignItems: "center" }}
        >
          <motion.span
            className="text-[14px] md:text-[20px] leading-none"
            animate={{ color: isOpen ? "#f7f1ed" : activeColor }}
            transition={{ duration: 0.3, ease: menuEase }}
          >
            Menu
          </motion.span>

          {/* Animated Hamburger Icon */}
          <div className="relative w-[24px] h-[24px] flex items-center justify-center">
            {/* Top Bar */}
            <motion.span
              className="absolute block w-[18px] h-[2px] rounded-full"
              animate={{
                rotate: isOpen ? 45 : 0,
                y: isOpen ? 0 : -3,
                backgroundColor: isOpen ? "#f7f1ed" : activeColor,
              }}
              transition={{ duration: 0.4, ease: menuEase }}
            />
            {/* Bottom Bar */}
            <motion.span
              className="absolute block w-[18px] h-[2px] rounded-full"
              animate={{
                rotate: isOpen ? -45 : 0,
                y: isOpen ? 0 : 3,
                backgroundColor: isOpen ? "#f7f1ed" : activeColor,
              }}
              transition={{ duration: 0.4, ease: menuEase }}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
