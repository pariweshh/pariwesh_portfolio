"use client";

import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
  useAnimation,
  useMotionValueEvent,
  animate,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/PageTransition";

import DotGrid from "@/components/DotGrid";
import SignatureText from "@/components/SignatureText";
import ParticlePortrait from "@/components/ParticlePortrait";
import Floating3DObject from "@/components/Floating3DObject";
import FloatingMenu from "@/components/FloatingMenu";
import { useIsMobile, useWindowHeight } from "@/hooks/useViewport";

/* ================= TYPES & UTILS ================= */
interface Project {
  logo: string;
  logoWidth: number;
  logoHeight: number;
  maxLogoWidth: string;
  mobileMaxLogoWidth: string;
  category: string;
  year: string;
  hoverBanner: string;
  href: string;
}

const rP: Project[] = [
  {
    logo: "/understood_logo.svg",
    logoWidth: 370,
    logoHeight: 79,
    maxLogoWidth: "40%",
    mobileMaxLogoWidth: "70%",
    category: "Product design | Visual branding",
    year: "2026",
    hoverBanner: "/understood_banner.webp",
    href: "/works/understood",
  },
  {
    logo: "/rameshwaram_logo.svg",
    logoWidth: 559,
    logoHeight: 140,
    maxLogoWidth: "52%",
    mobileMaxLogoWidth: "90%",
    category: "Marketing website",
    year: "2025",
    hoverBanner: "/rameshwaram_hover.webp",
    href: "/works/rameshwaram",
  },
  {
    logo: "/hattikaapi_logo.svg",
    logoWidth: 390,
    logoHeight: 126,
    maxLogoWidth: "45%",
    mobileMaxLogoWidth: "80%",
    category: "Marketing website",
    year: "2025",
    hoverBanner: "/hatti_banner.webp",
    href: "/works/hattikaapi",
  },
  {
    logo: "/sudharma_logo.svg",
    logoWidth: 343,
    logoHeight: 106,
    maxLogoWidth: "35%",
    mobileMaxLogoWidth: "65%",
    category: "Visual branding",
    year: "2025",
    hoverBanner: "/sudharma_hover.webp",
    href: "/works/sudharma",
  },
  {
    logo: "/HDx440_logo.svg",
    logoWidth: 347,
    logoHeight: 103,
    maxLogoWidth: "40%",
    mobileMaxLogoWidth: "75%",
    category: "Marketing website",
    year: "2023",
    hoverBanner: "/harley_hover.webp",
    href: "/works/harley",
  },
  {
    logo: "/Karizma_logo.svg",
    logoWidth: 396,
    logoHeight: 93,
    maxLogoWidth: "45%",
    mobileMaxLogoWidth: "90%",
    category: "Marketing website",
    year: "2023",
    hoverBanner: "/karizma_hover.webp",
    href: "/works/karizma",
  },
];

const tp = [
  { text: "Landing Pages", image: "/rameshwaram_landing.webp" },
  { text: "Visual branding", image: "/Sudharma_branding.webp" },
  { text: "Product design", image: "/understood.webp" },
];

const eg = 2.8;
const ey = 3.2;
const rG: [number, number, number, number] = [0.22, 1, 0.36, 1];
const rD = 1.8 + 1.1;
const rq = ["PARIWESH", "TAMRAKAR"];

const ep = "Hey there!";
const eh = "Curious? Have a look!";

type ClassValue = string | number | boolean | null | undefined;
function cn(...classes: ClassValue[]) {
  return classes.filter(Boolean).join(" ");
}

/* ================= SLIDE UP TEXT COMPONENT ================= */
interface SlideUpTextProps {
  text: string;
  delay: number;
  className?: string;
  style?: React.CSSProperties;
}

function SlideUpText({
  text,
  delay,
  className = "",
  style = {},
}: SlideUpTextProps) {
  return (
    <span
      className={cn(className, "inline-flex overflow-hidden")}
      style={{ ...style }}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{
            duration: 0.7,
            delay: delay + 0.04 * i,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/* ================= ANIMATED CHEVRON COMPONENT ================= */
interface ChevronRightIconProps {
  onMouseEnter?: (e: React.MouseEvent) => void;
  onMouseLeave?: (e: React.MouseEvent) => void;
  className?: string;
  size?: number;
  duration?: number;
  isAnimated?: boolean;
  color?: string;
  style?: React.CSSProperties;
}

interface ChevronRightIconRef {
  startAnimation: () => void;
  stopAnimation: () => void;
}

const ChevronRightIcon = forwardRef<ChevronRightIconRef, ChevronRightIconProps>(
  (
    {
      onMouseEnter,
      onMouseLeave,
      className = "",
      size = 24,
      duration = 1,
      isAnimated = true,
      color,
      style = {},
      ...rest
    },
    ref,
  ) => {
    const controls = useAnimation();
    const isExternalRefTriggered = useRef(false);

    useImperativeHandle(ref, () => {
      isExternalRefTriggered.current = true;
      return {
        startAnimation: () => controls.start("animate"),
        stopAnimation: () => controls.start("normal"),
      };
    });

    const handleMouseEnter = useCallback(
      (e: React.MouseEvent) => {
        if (isAnimated) {
          if (isExternalRefTriggered.current) {
            onMouseEnter?.(e);
          } else {
            controls.start("animate");
          }
        }
      },
      [controls, isAnimated, onMouseEnter],
    );

    const handleMouseLeave = useCallback(
      (e: React.MouseEvent) => {
        if (isExternalRefTriggered.current) {
          onMouseLeave?.(e);
        } else {
          controls.start("normal");
        }
      },
      [controls, onMouseLeave],
    );

    return (
      <div
        className={cn("inline-flex items-center justify-center", className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ color, ...style }}
        {...rest}
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={controls}
          initial="normal"
        >
          <motion.path
            d="m9 18 6-6-6-6"
            variants={{
              normal: { x: 0, opacity: 0 },
              animate: {
                x: [6, 10],
                opacity: [0, 0.4, 0],
                transition: { duration: 0.8 * duration },
              },
            }}
            stroke="currentColor"
          />
          <motion.path
            d="m9 18 6-6-6-6"
            variants={{
              normal: { x: 0, opacity: 1 },
              animate: {
                x: [0, 4, 0],
                opacity: [1, 0.6, 1],
                transition: { duration: 0.8 * duration },
              },
            }}
          />
        </motion.svg>
      </div>
    );
  },
);
ChevronRightIcon.displayName = "ChevronRightIcon";

/* ================= TYPEWRITER CURSOR FOLLOWER ================= */
function TypewriterFollower({ skipAnim = false }: { skipAnim?: boolean }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [text, setText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [showPill, setShowPill] = useState(true);
  const isMobile = useIsMobile(1000);

  useEffect(() => {
    if (isMobile || skipAnim) return;

    const timeouts: NodeJS.Timeout[] = [];
    let t = 800;

    // Type "Hey there!"
    for (let r = 1; r <= ep.length; r++) {
      const currentT = t;
      timeouts.push(setTimeout(() => setText(ep.slice(0, r)), currentT));
      t += 100;
    }

    t += 1200; // Pause
    timeouts.push(setTimeout(() => setShowCursor(true), t));

    // Delete "Hey there!"
    for (let r = ep.length - 1; r >= 0; r--) {
      const currentT = t;
      timeouts.push(setTimeout(() => setText(ep.slice(0, r)), currentT));
      t += 60;
    }

    t += 300; // Pause

    // Type "Curious? Have a look!"
    for (let r = 1; r <= eh.length; r++) {
      const currentT = t;
      timeouts.push(setTimeout(() => setText(eh.slice(0, r)), currentT));
      t += 100;
      if (r === 8) {
        // Extra pause after "?"
        t += 600;
      }
    }

    const endT = t;
    timeouts.push(setTimeout(() => setShowCursor(false), endT));
    timeouts.push(setTimeout(() => setShowPill(false), endT + 4000));

    return () => timeouts.forEach(clearTimeout);
  }, [isMobile, skipAnim]);

  useEffect(() => {
    if (isMobile) return;

    const parent = ref.current?.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    let targetX = window.innerWidth / 2 - rect.left;
    let targetY = window.innerHeight * 0.75 - rect.top;
    let currentX = targetX;
    let currentY = targetY;

    let isHovering = false;
    let hasMoved = false;
    let clientX = 0;
    let clientY = 0;
    let rafId = 0;

    if (ref.current) {
      ref.current.style.transform = `translate(${currentX}px, ${currentY}px)`;
      ref.current.style.opacity = "1";
    }

    const updateCenter = () => {
      const r = parent.getBoundingClientRect();
      const pillHeight = ref.current?.offsetHeight || 40;
      const mouseX = clientX - r.left;
      const mouseY = clientY - r.top;
      targetX = Math.max(24, Math.min(mouseX, r.width - 24));
      targetY = Math.max(24, Math.min(mouseY, r.height - 24 - pillHeight));
    };

    const checkHover = () => {
      const r = parent.getBoundingClientRect();
      const relativeX = clientX - r.left;
      const relativeY = clientY - r.top;
      return (
        relativeX >= 0 &&
        relativeX <= r.width &&
        relativeY >= 0 &&
        relativeY <= r.height
      );
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      if (ref.current) {
        ref.current.style.transform = `translate(${currentX}px, ${currentY}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      clientX = e.clientX;
      clientY = e.clientY;
      if (checkHover()) {
        const r = parent.getBoundingClientRect();
        targetX = e.clientX - r.left;
        targetY = e.clientY - r.top;
        isHovering = true;
        if (!hasMoved) {
          hasMoved = true;
          currentX = targetX;
          currentY = targetY;
        }
      } else if (isHovering) {
        isHovering = false;
        updateCenter();
      }
    };

    const onScroll = () => {
      if (checkHover()) {
        const r = parent.getBoundingClientRect();
        targetX = clientX - r.left;
        targetY = clientY - r.top;
        isHovering = true;
      } else if (isHovering) {
        isHovering = false;
        updateCenter();
      }
    };

    const onMouseLeave = () => {
      if (isHovering) {
        isHovering = false;
        updateCenter();
      }
    };

    document.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isMobile]);

  if (isMobile || skipAnim || !showPill) return null;

  return (
    <div
      ref={ref}
      className="absolute top-0 left-0 z-20 pointer-events-none"
      style={{ opacity: 0 }}
    >
      <AnimatePresence>
        {showPill && (
          <motion.span
            className="inline-block bg-[#FFE862] text-[#242424] text-[24px] px-6 py-3 rounded-full whitespace-nowrap"
            style={{
              fontFamily: "var(--font-aeonik), sans-serif",
              marginTop: "16px",
              transformOrigin: "center center",
            }}
            initial={{ opacity: 0, scale: 0.8, x: "-50%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%" }}
            exit={{ opacity: 0, scale: 0.8, x: "-50%" }}
            transition={{ duration: 0.25 }}
          >
            {text}
            {showCursor && (
              <motion.span
                className="inline-block w-0.5 h-[0.9em] bg-white ml-0.5 align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{
                  duration: 0.4,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              />
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ================= VECTOR SIGNATURE COMPONENT ================= */
function SignatureDrawing({ isMobile }: { isMobile: boolean }) {
  return (
    <motion.div
      initial={{
        scale: isMobile ? 1.2 : 2.5,
        top: "50%",
        y: "-50%",
        x: "-50%",
        left: "50%",
      }}
      animate={{
        scale: 1,
        top: isMobile ? "12%" : "7.5vh",
        y: "0%",
        x: "-50%",
        left: "50%",
      }}
      transition={{
        scale: { duration: 2, delay: 2.6, ease: [0.16, 1, 0.3, 1] },
        top: { duration: 2, delay: 2.6, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 2, delay: 2.6, ease: [0.16, 1, 0.3, 1] },
      }}
      className="absolute z-10"
    >
      <svg
        viewBox="10 45 420 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-signature-svg"
        style={{ width: "clamp(120px, 15vw, 191px)", height: "auto" }}
      >
        {/* Cursive P Stroke */}
        <motion.path
          d="M 130.0 65.3 L 70.0 137.3 C 65.0 141.8, 60.0 140.0, 62.0 132.8 C 70.0 114.8, 95.0 83.3, 120.0 65.3 C 140.0 50.0, 175.0 50.0, 190.0 69.8 C 200.0 78.8, 155.0 98.6, 118.0 78.8"
          stroke="#E48F5B"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        />
        {/* Dot */}
        <motion.path
          d="M 162.0 77.0 A 2 2 0 1 1 162.0 77.1 Z"
          fill="#E48F5B"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.1, delay: 1.6, ease: "easeOut" }}
          style={{ transformOrigin: "162px 77px" }}
        />
        {/* Wave Stroke */}
        <motion.path
          d="M 159.0 109.0 C 160.7 108.0, 162.0 107.0, 164.0 106.0 C 166.0 105.0, 169.0 104.0, 171.0 103.0 C 173.0 102.0, 174.2 101.0, 176.0 100.0 C 177.8 99.0, 180.2 97.0, 182.0 97.0 C 183.8 97.0, 185.3 98.7, 187.0 100.0 C 188.7 101.3, 189.8 104.2, 192.0 105.0 C 194.2 105.8, 197.3 105.5, 200.0 105.0 C 202.7 104.5, 205.5 103.0, 208.0 102.0 C 210.5 101.0, 212.7 99.8, 215.0 99.0 C 217.3 98.2, 219.5 97.7, 222.0 97.0 C 224.5 96.3, 227.7 94.8, 230.0 95.0 C 232.3 95.2, 233.8 97.0, 236.0 98.0 C 238.2 99.0, 240.5 100.7, 243.0 101.0 C 245.5 101.3, 248.5 100.5, 251.0 100.0 C 253.5 99.5, 255.5 98.8, 258.0 98.0 C 260.5 97.2, 263.5 95.3, 266.0 95.0 C 268.5 94.7, 270.7 95.2, 273.0 96.0 C 275.3 96.8, 277.5 99.2, 280.0 100.0 C 282.5 100.8, 285.3 101.0, 288.0 101.0 C 290.7 101.0, 293.3 100.2, 296.0 100.0 C 298.7 99.8, 301.3 100.0, 304.0 100.0 C 306.7 100.0, 309.3 100.0, 312.0 100.0 C 314.7 100.0, 317.3 100.0, 320.0 100.0 C 322.7 100.0, 325.3 100.0, 328.0 100.0 C 330.7 100.0, 333.3 100.0, 336.0 100.0 C 338.7 100.0, 341.3 100.0, 344.0 100.0 C 346.7 100.0, 349.3 100.0, 352.0 100.0 C 354.7 100.0, 357.3 99.8, 360.0 100.0 C 362.7 100.2, 365.3 100.8, 368.0 101.0 C 370.7 101.2, 373.3 100.8, 376.0 101.0 C 378.7 101.2, 381.3 101.8, 384.0 102.0 C 386.7 102.2, 389.3 101.8, 392.0 102.0 C 394.7 102.2, 397.3 102.7, 400.0 103.0 C 402.7 103.3, 405.3 103.7, 408.0 104.0 C 410.7 104.3, 414.3 104.7, 416.0 105.0 C 417.7 105.3, 417.3 105.7, 418.0 106.0"
          stroke="#E48F5B"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 1.65, ease: "easeOut" }}
        />
      </svg>
    </motion.div>
  );
}

/* ================= PARALLAX HERO BACKGROUND ================= */
function ParallaxBackground() {
  const { scrollY } = useScroll();
  const [scribbleActive, setScribbleActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [frame, setFrame] = useState(1);
  const [windowHeight, setWindowHeight] = useState(800);

  useEffect(() => {
    // Preload all 48 frames in the background
    for (let i = 1; i <= 48; i++) {
      const img = new window.Image();
      img.src = `/sequence/frame_${String(i).padStart(4, "0")}.png`;
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1024);
      setIsDesktop(w >= 1024);
      setWindowHeight(window.innerHeight);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const offsetBase = isMobile ? 80 : isTablet || isDesktop ? 180 : 250;
  const backgroundY = useTransform(scrollY, (v) => offsetBase - 0.25 * v);

  // Scroll animation starts a bit earlier to feel more responsive, just after the hero leaves
  const startScroll = windowHeight + 100;
  const endScroll = startScroll + windowHeight * (isMobile ? 0.65 : 0.85);
  const frameIndex = useTransform(
    scrollY,
    [0, startScroll, endScroll],
    [1, 1, 48],
  );

  useEffect(() => {
    return frameIndex.on("change", (latest) => {
      const rounded = Math.min(48, Math.max(1, Math.round(latest)));
      setFrame(rounded);
    });
  }, [frameIndex]);

  // Animate scribble when scroll is past 85.5% of window height
  useEffect(() => {
    const unsubscribe = scrollY.on("change", (v) => {
      if (!scribbleActive && v >= 0.855 * window.innerHeight) {
        setScribbleActive(true);
      }
    });
    return () => unsubscribe();
  }, [scribbleActive, scrollY]);

  return (
    <motion.section
      className="fixed inset-0 w-full overflow-hidden flex flex-col items-center justify-end z-0 h-[120vh] md:h-[140vh] lg:h-[120vh] xl:h-[120vh] 2xl:h-[120vh]"
      style={{
        background:
          "radial-gradient(circle at 55% 45%, #a65f1c 0%, #96571a 25%, #81410c 50%, #5b2804 75%, #3a1802 100%)",
        y: backgroundY,
      }}
    >
      {/* Interactive Dot Grid Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 60% 80%, #a65f1c 0%, #96571a 0%, #81410c 50%, #5b2804 75%, #3a1802 100%)",
        }}
      >
        <DotGrid interactive={!isMobile} />
      </div>

      {/* Scribble Drawing */}
      {/* <motion.div
        className="absolute z-3 flex items-center justify-center pointer-events-none w-[140%] md:w-[70%]"
        style={{ bottom: isMobile ? "50%" : "40%" }}
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={
          scribbleActive
            ? { clipPath: "inset(0 0% 0 0)" }
            : { clipPath: "inset(0 100% 0 0)" }
        }
        transition={{ duration: 1.2, delay: 0.25, ease: "easeInOut" }}
      >
        <Image
          src="/scribble.svg"
          alt=""
          width={900}
          height={300}
          className="w-full h-auto"
          priority
        />
      </motion.div> */}

      {/* Hero Portrait Sequence */}
      <div className="relative z-2 flex items-end justify-center pointer-events-none h-[75%] md:h-[78%] w-full">
        <img
          src={`/sequence/frame_${String(frame).padStart(4, "0")}.png`}
          alt="Pariwesh Tamrakar"
          className="block object-bottom w-full h-full object-cover portrait-sequence-mask"
        />
      </div>
    </motion.section>
  );
}

/* ================= PANEL SLIDER Reveal COMPONENT ================= */
const getGaussianWeight = (index: number) => {
  const c = 5 / 3.5;
  const x = index - 2;
  return Math.exp(-(x * x) / (2 * c * c));
};

interface PanelProps {
  scrollY: MotionValue<number>;
  weight: number;
  scrollStart: number;
  scrollRange: number;
}

function Panel({ scrollY, weight, scrollStart, scrollRange }: PanelProps) {
  const start = scrollStart + (1 - weight) * scrollRange;
  const y = useTransform(
    scrollY,
    [start, start + 0.9 * scrollRange],
    [0, -200],
  );
  return (
    <motion.div className="flex-1 bg-[#f7f1ed]" style={{ y, height: 200 }} />
  );
}

function PanelSlider() {
  const { scrollY } = useScroll();
  const windowHeight = useWindowHeight(900);

  const scrollRange = 0.95 * windowHeight;

  return (
    <div
      className="relative z-10 flex w-full overflow-hidden"
      style={{ height: 200 }}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Panel
          key={i}
          scrollY={scrollY}
          weight={getGaussianWeight(i)}
          scrollStart={0}
          scrollRange={scrollRange}
        />
      ))}
    </div>
  );
}

/* ================= HERO SECTION COMPONENT ================= */
function HeroSection({ skipAnim = false }: { skipAnim?: boolean }) {
  // When skipAnim is set the hero jumps straight to its final state (2);
  // otherwise it progresses 0 -> 1 -> 2 on timers. Deriving `state` from
  // skipAnim avoids setting state synchronously inside the effect.
  const [animStep, setAnimStep] = useState(0);
  const state = skipAnim ? 2 : animStep;
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setIsDesktop(w >= 1280);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (skipAnim) return;
    const t1 = setTimeout(() => setAnimStep(1), 800);
    const t2 = setTimeout(() => setAnimStep(2), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [skipAnim]);

  return (
    <section className="relative z-10 h-screen w-full overflow-hidden bg-[#f7f1ed] flex flex-col">
      <TypewriterFollower skipAnim={skipAnim} />
      <SignatureDrawing isMobile={isMobile} />

      {/* Grid Pattern overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/grid.webp)",
          backgroundSize: "80%",
          backgroundPosition: "center",
          backgroundRepeat: "repeat",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 85%, transparent 85%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 85%, transparent 85%)",
        }}
      />

      <div
        className="hero-title-group relative z-10 flex items-center justify-center w-full"
        style={{ marginTop: "auto", marginBottom: "40vh" }}
      >
        {/* Left Line */}
        <motion.div
          className="hero-lines flex items-center"
          style={{ position: "absolute", left: "5%", right: "50%" }}
          initial={{ marginRight: isDesktop ? 288 : 240 }}
          animate={{ marginRight: isDesktop ? 400 : 300 }}
          transition={{ duration: 1.2, delay: eg, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="flex-1 h-px bg-[#ACACAC] origin-left"
            initial={{ scaleX: 0 }}
            animate={state >= 1 ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="hero-location-wrap hero-vd-wrap pl-5 overflow-hidden">
            {state >= 2 && (
              <>
                <SlideUpText
                  text="Full Stack"
                  delay={ey - eg}
                  className="hero-subtitle-text text-[#242424] leading-[1.2] whitespace-nowrap"
                  style={{
                    fontFamily: "var(--font-aeonik), sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                />
                <br />
                <SlideUpText
                  text="AI Developer"
                  delay={ey - eg + 0.28}
                  className="hero-subtitle-text text-[#242424] leading-[1.2] whitespace-nowrap"
                  style={{
                    fontFamily: "var(--font-aeonik), sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                />
              </>
            )}
          </div>
        </motion.div>

        {/* Actual Interactive Letters */}
        <div
          style={{
            pointerEvents: "auto",
            visibility: state >= 2 ? "visible" : "hidden",
          }}
        >
          <SignatureText
            className="whitespace-nowrap text-center"
            fontSize={isMobile ? "68px" : "clamp(100px, 6vw, 142px)"}
            rollIn={state >= 2}
            hoverEnabled={state >= 2}
            autoSweep={true}
            lines={rq}
          />
        </div>

        {/* Right Line */}
        <motion.div
          className="hero-lines flex items-center"
          style={{ position: "absolute", right: "5%", left: "50%" }}
          initial={{ marginLeft: isDesktop ? 288 : 240 }}
          animate={{ marginLeft: isDesktop ? 400 : 300 }}
          transition={{ duration: 1.2, delay: eg, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-location-wrap pr-5 overflow-hidden">
            {state >= 2 && (
              <>
                <SlideUpText
                  text="Based in"
                  delay={ey - eg}
                  className="hero-subtitle-text text-[#242424] leading-none whitespace-nowrap"
                  style={{
                    fontFamily: "var(--font-aeonik), sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                />
                <br />
                <SlideUpText
                  text="Sydney, Australia"
                  delay={ey - eg + 0.36}
                  className="hero-subtitle-text text-[#242424] leading-none whitespace-nowrap"
                  style={{
                    fontFamily: "var(--font-aeonik), sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                />
              </>
            )}
          </div>
          <motion.div
            className="flex-1 h-px bg-[#c4bbb4] origin-right"
            initial={{ scaleX: 0 }}
            animate={state >= 1 ? { scaleX: 1 } : {}}
            transition={{ duration: 1.2, delay: 0, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ================= EXPERIENCE HIGHLIGHTS SECTION ================= */
interface ExperienceWordProps {
  word: { text: string; bold?: boolean };
  index: number;
  total: number;
  progress: MotionValue<number>;
  isLast: boolean;
  fontSize?: string;
}

function ExperienceWord({
  word,
  index,
  total,
  progress,
  isLast,
  fontSize,
}: ExperienceWordProps) {
  const a = ((index + 1) / total) * 0.45;
  const c = (index / total) * 0.45;

  const opacity = useTransform(progress, (v: number) => {
    if (index === 0 || v >= a) return 1;
    if (v >= c) return 0.4;
    return 0.2;
  });

  return isLast ? (
    <motion.span
      style={{
        opacity,
        fontWeight: word.bold ? 700 : 400,
        fontFamily: "'Aeonik TRIAL', sans-serif",
        ...(fontSize ? { fontSize } : {}),
      }}
    >
      {word.text.slice(0, -1)}
      <span className="relative inline-block">
        {word.text.slice(-1)}
        <ScribbleHighlight progress={progress} />
      </span>{" "}
    </motion.span>
  ) : (
    <motion.span
      style={{
        opacity,
        fontWeight: word.bold ? 700 : 400,
        fontFamily: "'Aeonik TRIAL', sans-serif",
        ...(fontSize ? { fontSize } : {}),
      }}
    >
      {word.text}{" "}
    </motion.span>
  );
}

interface ScribbleDashProps {
  progress: MotionValue<number>;
  pathD: string;
  pathLength: number;
  dOffset: number;
  step: number;
  width: number;
}

// One stroke segment of the scribble highlight. Extracted into its own
// component so each useTransform is called at a component top level rather
// than inside a .map() callback (which violates the Rules of Hooks).
function ScribbleDash({
  progress,
  pathD,
  pathLength,
  dOffset,
  step,
  width,
}: ScribbleDashProps) {
  const dasharray = useTransform(progress, (v: number) => {
    if (v <= 0.45) return `0 ${pathLength}`;
    const currentProgress = Math.min(
      ((v - 0.45) / 0.55) * pathLength,
      dOffset + step,
    );
    if (currentProgress <= dOffset) return `0 ${pathLength}`;
    return `0 ${dOffset} ${currentProgress - dOffset} ${pathLength}`;
  });

  return (
    <motion.path
      d={pathD}
      stroke="#f7f1ed"
      strokeWidth={width}
      strokeLinecap="butt"
      fill="none"
      style={{ strokeDasharray: dasharray }}
    />
  );
}

function ScribbleHighlight({ progress }: { progress: MotionValue<number> }) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const [pathLength, setPathLength] = useState(1000);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (pathRef.current) {
      const len = pathRef.current.getTotalLength();
      setPathLength(len);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = progress.on("change", (v: number) => {
      setActive(v >= 0.45);
    });
    return () => unsubscribe();
  }, [progress]);

  const step = pathLength / 12;

  const pathD =
    "M 2 0 L 2 30 C 2 80 -20 230 -150 150 S -300 360 -500 200 S -800 440 -1470 370 S -2200 300 -3200 360";

  return (
    <svg
      viewBox="0 0 200 600"
      fill="none"
      style={{
        position: "absolute",
        left: "0.07em",
        top: "0.72em",
        width: "2em",
        height: "6em",
        overflow: "visible",
        pointerEvents: "none",
        opacity: active ? 1 : 0,
      }}
    >
      <path ref={pathRef} d={pathD} stroke="none" fill="none" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <ScribbleDash
          key={idx}
          progress={progress}
          pathD={pathD}
          pathLength={pathLength}
          dOffset={idx * step}
          step={step}
          width={8 + (idx / 11) * 8}
        />
      ))}
    </svg>
  );
}

const experienceWords = [
  [{ text: "4+ years", bold: true }, { text: "of" }, { text: "engineering" }],
  [{ text: "intelligent" }, { text: "agent" }, { text: "systems" }, { text: "and" }],
  [{ text: "full-stack" }, { text: "apps" }, { text: "that" }, { text: "scale" }],
];
const flattenedWords = experienceWords.flat();

function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end end"],
  });

  const [launched, setLaunched] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      if (!launched && v >= 0.45) {
        setLaunched(true);
      }
    });
    return () => unsubscribe();
  }, [launched, scrollYProgress]);

  const lineScale = useTransform(scrollYProgress, [0, 0.45], [0, 1]);
  const mouseCoords = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseCoords.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseCoords.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-10"
      style={{ height: "250vh" }}
    >
      <section className="sticky top-0 w-full bg-[#242424] flex flex-col overflow-hidden h-screen">
        {/* Grey Background DotGrid */}
        <div
          className="absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 80%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 80%, transparent 100%)",
          }}
        >
          <DotGrid
            dotColor={[50, 50, 50]}
            hoverColor={[80, 80, 80]}
            interactive={!isMobile}
          />
        </div>

        {/* 3D R3F Models */}
        <Floating3DObject
          type="react"
          launched={launched}
          mouse={mouseCoords}
        />
        <Floating3DObject
          type="claude"
          launched={launched}
          mouse={mouseCoords}
        />
        <Floating3DObject type="node" launched={launched} mouse={mouseCoords} />

        {/* Text presentation */}
        {isMobile ? (
          <p
            className="absolute z-10 text-left text-[#f7f1ed] pointer-events-none"
            style={{
              left: "9%",
              top: "36%",
              width: "84%",
              fontFamily: "'Aeonik TRIAL', sans-serif",
              letterSpacing: "-2%",
              lineHeight: 1.05,
            }}
          >
            {flattenedWords.map((word, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === flattenedWords.length - 1;
              return (
                <React.Fragment key={idx}>
                  <ExperienceWord
                    word={word}
                    index={idx}
                    total={flattenedWords.length}
                    progress={scrollYProgress}
                    isLast={isLast}
                    fontSize={isFirst ? "17.8vw" : "9.8vw"}
                  />
                  {isFirst && (
                    <>
                      <br />
                      <span style={{ display: "block", height: "12px" }} />
                    </>
                  )}
                </React.Fragment>
              );
            })}
          </p>
        ) : (
          <div className="flex-1 flex items-center justify-center w-full pointer-events-none">
            <div className="relative z-10 flex items-center w-full pointer-events-none">
              <motion.div
                className="flex-1 h-px bg-[#ACACAC] ml-[5%] origin-left"
                style={{ scaleX: lineScale }}
              />
              <p
                className="text-[#f7f1ed] text-center text-[80px] lg:text-[64px] xl:text-[72px] 2xl:text-[80px] 3xl:text-[100px] leading-[1.05] mx-10 whitespace-nowrap"
                style={{
                  fontFamily: "'Aeonik TRIAL', sans-serif",
                  letterSpacing: "-2%",
                }}
              >
                {experienceWords.map((line, rIdx) => {
                  const preCount = experienceWords
                    .slice(0, rIdx)
                    .reduce((acc, curr) => acc + curr.length, 0);
                  return (
                    <span key={rIdx}>
                      {rIdx > 0 && <br />}
                      {line.map((word, wIdx) => {
                        const globalIdx = preCount + wIdx;
                        return (
                          <ExperienceWord
                            key={globalIdx}
                            word={word}
                            index={globalIdx}
                            total={flattenedWords.length}
                            progress={scrollYProgress}
                            isLast={globalIdx === flattenedWords.length - 1}
                          />
                        );
                      })}
                    </span>
                  );
                })}
              </p>
              <motion.div
                className="flex-1 h-px bg-[#ACACAC] mr-[5%] origin-right"
                style={{ scaleX: lineScale }}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

/* ================= CURATED PROJECTS GRID CARD ================= */
interface ProjectCardProps {
  project: Project;
  index: number;
  skipAnim: boolean;
  onHoverChange: (hovered: boolean) => void;
}

function ProjectCard({
  project,
  index,
  skipAnim,
  onHoverChange,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.3 });
  const [hovered, setHovered] = useState(false);

  const hasBanner = !!project.hoverBanner;

  const hoverOverlay = (
    <AnimatePresence>
      {hovered && project.hoverBanner && (
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            pointerEvents: "none",
          }}
        >
          <Image
            src={project.hoverBanner}
            alt=""
            fill
            className="object-cover"
            style={{ opacity: 0.6 }}
            unoptimized
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, transparent 40%, #F7F1ED 100%)",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );

  const yearText = (
    <SlideUpTextInView
      text={project.year}
      inView={inView}
      delay={0.1}
      skipAnim={skipAnim}
      className="text-[#636363] text-[12px] md:text-[18px] uppercase leading-none text-center"
      style={{
        fontFamily: "'Aeonik TRIAL', sans-serif",
        letterSpacing: "-0.02em",
        position: "relative",
        zIndex: 2,
      }}
    />
  );

  const logoGraphic = (
    <motion.div
      className="flex items-center justify-center w-full"
      initial={skipAnim ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      animate={
        skipAnim || inView
          ? hovered
            ? { opacity: 1, scale: 0.8, y: 65 }
            : { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.8 }
      }
      transition={
        skipAnim
          ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
          : {
              duration: 0.4,
              delay: 0.2 * (!inView ? 1 : 0),
              ease: [0.22, 1, 0.36, 1],
            }
      }
      style={{ position: "relative", zIndex: 2 }}
    >
      <Image
        src={project.logo}
        alt={project.category}
        width={project.logoWidth}
        height={project.logoHeight}
        className="h-auto object-contain works-logo"
        style={
          {
            "--logo-max-w": project.maxLogoWidth,
            "--logo-max-w-mobile": project.mobileMaxLogoWidth,
          } as React.CSSProperties
        }
      />
    </motion.div>
  );

  const categoryText = (
    <SlideUpTextInView
      text={project.category}
      inView={inView}
      delay={0.3}
      skipAnim={skipAnim}
      className="text-[#242424] text-[12px] md:text-[18px] uppercase leading-none text-center"
      style={{
        fontFamily: "'Trobika', sans-serif",
        letterSpacing: "-0.03em",
        position: "relative",
        zIndex: 2,
      }}
    />
  );

  const viewProjectMobileButton = (
    <motion.div
      className="md:hidden flex items-center gap-1.75 border border-[#242424] rounded-full px-1.75 py-1.25"
      style={{ position: "relative", zIndex: 2 }}
      initial={skipAnim ? { opacity: 1 } : { opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={
        skipAnim
          ? { duration: 0 }
          : { duration: 0.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <span
        className="text-[#242424] text-[12px] leading-none whitespace-nowrap"
        style={{
          fontFamily: "'Aeonik TRIAL', sans-serif",
          letterSpacing: "-0.02em",
        }}
      >
        View project
      </span>
      <svg
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#242424"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 17L17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </motion.div>
  );

  const cardContent = (
    <>
      <div className="hidden md:block">{hoverOverlay}</div>
      <div className="hidden md:contents">
        {yearText}
        <div className="flex items-center justify-center flex-1 w-full">
          {logoGraphic}
        </div>
        {categoryText}
      </div>
      <div className="flex md:hidden flex-col items-center justify-between w-full flex-1">
        {yearText}
        <div className="flex flex-col items-center gap-6">
          {logoGraphic}
          {categoryText}
        </div>
        {viewProjectMobileButton}
      </div>
    </>
  );

  const cardBody = (
    <div
      ref={cardRef}
      className="w-full md:w-1/2 border-b border-x md:border-x-0 md:border-r border-[#ACACAC] flex flex-col items-center justify-between overflow-hidden min-h-59.5 md:min-h-87 3xl:min-h-[540px]"
      style={{ padding: "16px 24px", position: "relative", cursor: "pointer" }}
      onMouseEnter={() => {
        if (window.innerWidth >= 768) {
          if (hasBanner) setHovered(true);
          onHoverChange(true);
        }
      }}
      onMouseLeave={() => {
        if (window.innerWidth >= 768) {
          if (hasBanner) setHovered(false);
          onHoverChange(false);
        }
      }}
    >
      {cardContent}
    </div>
  );

  return project.href ? (
    <TransitionLink href={project.href} className="contents">
      {cardBody}
    </TransitionLink>
  ) : (
    cardBody
  );
}

/* ================= SLIDE UP TEXT IN VIEW ================= */
interface SlideUpTextInViewProps {
  text: string;
  inView: boolean;
  delay: number;
  className?: string;
  style?: React.CSSProperties;
  skipAnim?: boolean;
}

function SlideUpTextInView({
  text,
  inView,
  delay,
  className = "",
  style = {},
  skipAnim = false,
}: SlideUpTextInViewProps) {
  return (
    <span
      className={className}
      style={{
        ...style,
        display: "inline-flex",
        overflow: "hidden",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      {text.split("").map((char, r) => (
        <motion.span
          key={r}
          initial={skipAnim ? { y: "0%" } : { y: "100%" }}
          animate={
            inView ? { y: "0%" } : skipAnim ? { y: "0%" } : { y: "100%" }
          }
          transition={
            skipAnim
              ? { duration: 0 }
              : {
                  duration: 0.7,
                  delay: delay + 0.03 * r,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/* ================= SHOWCASE SECTION (between Experience & Works) ================= */

const showcaseItems = [
  { text: "Landing Pages", image: "/rameshwaram_landing.webp" },
  { text: "Visual branding", image: "/Sudharma_branding.webp" },
  { text: "Product design", image: "/understood.webp" },
];

function ShowcaseSection({ skipAnim = false }: { skipAnim?: boolean }) {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const inView = useInView(sectionRef, {
    once: true,
    amount: isMobile ? 0.6 : 0.3,
  });
  const active = !!skipAnim || inView;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [index, setIndex] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);
  const [scale, setScale] = useState(1.15);

  const yellowWipeRef = useRef<HTMLDivElement | null>(null);
  const currentIndexRef = useRef(0);
  const isAnimatingWipeRef = useRef(false);
  const nextIndexRef = useRef(0);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cursorFollowerRef = useRef<HTMLDivElement | null>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [lg, setLg] = useState(false);
  const [xl, setXl] = useState(false);
  const [xxl, setXxl] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setLg(w >= 1024 && w < 1280);
      setXl(w >= 1280 && w < 1536);
      setXxl(w >= 1920);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Custom cursor follower tracking
  useEffect(() => {
    if (isMobile) return;
    const card = cardRef.current;
    const cursor = cursorFollowerRef.current;
    if (!card || !cursor) return;

    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
    };

    const animateCursor = () => {
      cx += (tx - cx) * 0.15;
      cy += (ty - cy) * 0.15;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(animateCursor);
    };

    card.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(animateCursor);

    return () => {
      card.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [isMobile]);

  const R = useTransform(
    scrollYProgress,
    [0, 1],
    ["0em", `${-(showcaseItems.length - 1)}em`],
  );

  const triggerWipeTransition = useCallback(() => {
    isAnimatingWipeRef.current = true;
    const wipeEl = yellowWipeRef.current;
    if (!wipeEl) {
      setImgIndex(nextIndexRef.current);
      isAnimatingWipeRef.current = false;
      return;
    }

    animate(wipeEl, { y: "100%" }, { duration: 0 }).then(() => {
      animate(
        wipeEl,
        { y: "0%" },
        { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      ).then(() => {
        const nextIdx = nextIndexRef.current;
        setImgIndex(nextIdx);
        setScale(1.15);

        animate(
          wipeEl,
          { y: "-100%" },
          { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
        ).then(() => {
          isAnimatingWipeRef.current = false;
          if (nextIndexRef.current !== nextIdx) {
            triggerWipeTransition();
          }
        });

        // Zoom image scale out from 1.15 to 1.0 simultaneously
        animate(1.15, 1.0, {
          duration: 1.0,
          ease: [0.22, 1, 0.36, 1],
          onUpdate: (latest) => setScale(latest),
        });
      });
    });
  }, []);

  const changeActiveIndex = useCallback(
    (newIdx: number) => {
      nextIndexRef.current = newIdx;
      setIndex(newIdx);
      if (!isAnimatingWipeRef.current) {
        triggerWipeTransition();
      }
    },
    [triggerWipeTransition],
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = Math.min(
      Math.floor(latest * showcaseItems.length),
      showcaseItems.length - 1,
    );
    if (nextIdx !== currentIndexRef.current) {
      currentIndexRef.current = nextIdx;
      changeActiveIndex(nextIdx);
    }
  });

  const taglineWords =
    "Designing experiences that help brands grow through".split(" ");

  const T = (
    <p
      className="text-[#242424] text-[18px] md:text-[24px] lg:text-[18px] xl:text-[20px] 2xl:text-[24px] 3xl:text-[30px] leading-[1.2] flex flex-wrap justify-center md:justify-end"
      style={{
        fontFamily: "var(--font-aeonik), sans-serif",
        letterSpacing: "-2%",
        gap: "0 0.2em",
      }}
    >
      {taglineWords.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={
              skipAnim ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
            }
            animate={
              active ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
            }
            transition={
              skipAnim
                ? { duration: 0 }
                : {
                    duration: 0.5,
                    delay: 0.8 + 0.08 * i,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
          >
            {word}
          </motion.span>
        </span>
      ))}
    </p>
  );

  const W = (
    <motion.div
      className="flex flex-col items-center md:items-end"
      style={{
        y: R,
        fontSize: isMobile
          ? "32px"
          : lg
            ? "44px"
            : xl
              ? "52px"
              : xxl
                ? "80px"
                : "64px",
      }}
    >
      {showcaseItems.map((item, o) => {
        const isSelected = o === index;
        return (
          <motion.span
            key={item.text}
            className="inline-flex overflow-hidden"
            style={{
              marginBottom: "0.25em",
              paddingRight: isMobile ? 0 : "1%",
              transformOrigin: isMobile ? "center center" : "right center",
            }}
            animate={{ scale: isSelected ? 1 : isMobile ? 0.8 : 0.85 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {item.text.split("").map((char, l) => (
              <motion.span
                key={l}
                className="text-[#242424] leading-none uppercase"
                style={{
                  display: "inline-block",
                  whiteSpace: "pre",
                  fontFamily: "var(--font-trobika), sans-serif",
                  fontSize: isMobile
                    ? "32px"
                    : lg
                      ? "48px"
                      : xl
                        ? "56px"
                        : xxl
                          ? "80px"
                          : "64px",
                  letterSpacing: isMobile ? "-1.05px" : "-3%",
                }}
                initial={
                  skipAnim
                    ? {
                        y: "0%",
                        opacity: isSelected ? 1 : isMobile ? 0.3 : 0.2,
                      }
                    : { y: "100%", opacity: 0 }
                }
                animate={
                  active
                    ? {
                        y: "0%",
                        opacity: isSelected ? 1 : isMobile ? 0.3 : 0.2,
                      }
                    : { y: "100%", opacity: 0 }
                }
                transition={
                  skipAnim
                    ? { duration: 0 }
                    : {
                        y: {
                          duration: 0.7,
                          delay: 1.2 + 0.15 * o + 0.04 * l,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                      }
                }
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        );
      })}
    </motion.div>
  );

  const P = (
    <div
      ref={cardRef}
      className="relative overflow-hidden rounded-2xl w-[calc(100%-64px)] md:w-3/4"
      style={{
        border: "1px solid #BCBCBC",
        cursor: isMobile ? "pointer" : "none",
      }}
      onMouseEnter={() => !isMobile && setIsHovering(true)}
      onMouseLeave={() => !isMobile && setIsHovering(false)}
      onClick={() => {
        const worksSec = document.getElementById("works");
        if (worksSec) {
          const lenis = (window as any).lenis;
          if (lenis && typeof lenis.scrollTo === "function") {
            lenis.scrollTo(worksSec, { duration: 1.2 });
          } else {
            worksSec.scrollIntoView({ behavior: "smooth" });
          }
        }
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "center",
        }}
      >
        <Image
          src={showcaseItems[imgIndex].image}
          alt={showcaseItems[imgIndex].text}
          width={1200}
          height={800}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Orange gradient wipe overlay */}
      <div
        ref={yellowWipeRef}
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 55% 45%, #a65f1c 0%, #96571a 25%, #81410c 50%, #5b2804 75%, #3a1802 100%)",
          transform: "translateY(100%)",
        }}
      />

      {/* Intro orange gradient wipe overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 55% 45%, #a65f1c 0%, #96571a 25%, #81410c 50%, #5b2804 75%, #3a1802 100%)",
        }}
        initial={skipAnim ? { y: "-100%" } : { y: "0%" }}
        animate={active ? { y: "-100%" } : { y: "0%" }}
        transition={
          skipAnim
            ? { duration: 0 }
            : { duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
      />

      {!isMobile && (
        <div
          ref={cursorFollowerRef}
          className="absolute top-0 left-0 pointer-events-none"
          style={{ zIndex: 10 }}
        >
          <motion.div
            className="flex flex-col items-center justify-center rounded-full bg-[#000000]/70"
            style={{ width: 160, height: 160 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={
              isHovering ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className="text-white text-center leading-tight"
              style={{
                fontFamily: "var(--font-aeonik), sans-serif",
                fontSize: 18,
              }}
            >
              View all works
              <br />
              below
            </span>
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-1"
              animate={isHovering ? { y: [0, 4, 0] } : { y: 0 }}
              transition={
                isHovering
                  ? {
                      duration: 0.8,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatDelay: 0.3,
                    }
                  : { duration: 0.2 }
              }
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M12 5l0 14" />
              <path d="M16 15l-4 4" />
              <path d="M8 15l4 4" />
            </motion.svg>
          </motion.div>
        </div>
      )}
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="relative z-10"
      style={{ height: `${showcaseItems.length * (isMobile ? 100 : 150)}vh` }}
    >
      <section
        ref={sectionRef}
        className="sticky top-0 w-full bg-[#f7f1ed] flex flex-col h-screen overflow-hidden"
      >
        {/* Brush stroke divider at top */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brush stroke.webp"
          alt=""
          className="relative w-full h-auto block"
          style={{ zIndex: 1 }}
        />

        {isMobile ? (
          <div className="relative flex flex-col items-center w-full flex-1 pt-[120px] pb-8 overflow-hidden">
            <div className="px-[32px] w-full">{T}</div>
            <div className="mt-12 md:mt-24">{W}</div>
            <div className="mt-auto mb-12 flex justify-center w-full">{P}</div>
          </div>
        ) : (
          <div className="relative flex flex-row items-center w-full flex-1 gap-8 md:gap-10 lg:gap-10 xl:gap-14 2xl:gap-20 px-8 md:px-10 lg:px-10 xl:px-14 2xl:px-20 pb-8 overflow-hidden">
            <div className="flex flex-col items-end w-full flex-1">
              <div className="mb-8 md:mb-20 lg:mb-28 xl:mb-32 2xl:mb-48">
                {T}
              </div>
              {W}
            </div>
            <div className="w-full flex-1 flex items-center justify-center">
              {P}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

/* ================= WORKS GRID SECTION ================= */
function WorksSection({ skipAnim = false }: { skipAnim?: boolean }) {
  const isMobile = useIsMobile();
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(triggerRef, { once: true, amount: 0.3 });
  const a = skipAnim || inView;

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cursorFollowerRef = useRef<HTMLDivElement | null>(null);
  const chevronRef = useRef<ChevronRightIconRef | null>(null);

  const [hovered, setHovered] = useState(false);

  // Custom cursor movement handler
  useEffect(() => {
    if (isMobile) return;

    const section = sectionRef.current;
    const cursorFollower = cursorFollowerRef.current;
    if (!section || !cursorFollower) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };

    const animateCursor = () => {
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      if (cursorFollower) {
        cursorFollower.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animateCursor);
    };

    section.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(animateCursor);

    return () => {
      section.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [isMobile]);

  // Arrow pulsing timer on hover
  useEffect(() => {
    if (!hovered || isMobile) return;
    chevronRef.current?.startAnimation();
    const interval = setInterval(
      () => chevronRef.current?.startAnimation(),
      1500,
    );
    return () => clearInterval(interval);
  }, [hovered, isMobile]);

  const onHoverChange = (isHovered: boolean) => {
    setHovered(isHovered);
  };

  const gridRows = Math.ceil(rP.length / 2);

  return (
    <section
      ref={sectionRef}
      id="works"
      className={cn(
        "relative z-10 bg-[#f7f1ed] w-full",
        hovered && !isMobile && "works-cursor-hidden",
      )}
    >
      {/* Floating Custom Cursor */}
      {!isMobile && (
        <div
          ref={cursorFollowerRef}
          className="absolute top-0 left-0 z-30 pointer-events-none"
        >
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="flex items-center gap-2 bg-[#f7f1ed] border border-[#242424] rounded-[72px] px-6 py-3 whitespace-nowrap"
                style={{ fontFamily: "'Aeonik TRIAL', sans-serif" }}
                initial={{ opacity: 0, scale: 0.7, x: "-50%", y: "-50%" }}
                animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                exit={{ opacity: 0, scale: 0.7, x: "-50%", y: "-50%" }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="text-[#242424] text-[18px] leading-none">
                  View project
                </span>
                <ChevronRightIcon ref={chevronRef} size={24} color="#242424" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Header Info */}
      <div
        ref={triggerRef}
        className="flex flex-col items-center pt-[10vh] pb-[8vh] px-[10%] md:px-[5%]"
      >
        <h2
          className="text-[#242424] text-center text-[32px] md:text-[40px] lg:text-[40px] xl:text-[48px] 2xl:text-[56px] leading-none uppercase"
          style={{ fontFamily: "'Trobika', sans-serif", letterSpacing: "-3%" }}
        >
          {["Curated", "Projects"].map((word, wordIdx) => (
            <span key={wordIdx}>
              {wordIdx === 1 && <br className="md:hidden" />}
              <span className="inline-flex overflow-hidden flex-wrap px-1">
                {word.split("").map((char, charIdx) => {
                  const globalIdx = wordIdx === 0 ? charIdx : 8 + charIdx;
                  return (
                    <motion.span
                      key={charIdx}
                      initial={skipAnim ? { y: "0%" } : { y: "100%" }}
                      animate={a ? { y: "0%" } : { y: "100%" }}
                      transition={
                        skipAnim
                          ? { duration: 0 }
                          : {
                              duration: 0.7,
                              delay: 0.1 + 0.04 * Number(globalIdx),
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                      style={{ display: "inline-block", whiteSpace: "pre" }}
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            </span>
          ))}
        </h2>
        <motion.p
          className="text-[#242424] text-center text-[16px] md:text-[18px] lg:text-[20px] xl:text-[20px] 2xl:text-[24px] leading-[1.3] mt-8 max-w-196"
          style={{
            fontFamily: "'Aeonik TRIAL', sans-serif",
            letterSpacing: "-2%",
          }}
          initial={skipAnim ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={a ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={
            skipAnim
              ? { duration: 0 }
              : { duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }
          }
        >
          Selection of projects across branding, product design, and visual
          systems - each one built with intention.
        </motion.p>
      </div>

      {/* Grid Container */}
      <div
        className="relative flex flex-col md:flex-row md:flex-wrap border-t md:border-l border-[#ACACAC] mx-4 md:mx-10"
        style={{ overflow: "visible" }}
      >
        {rP.map((project, idx) => (
          <ProjectCard
            key={idx}
            project={project}
            index={idx}
            skipAnim={skipAnim}
            onHoverChange={onHoverChange}
          />
        ))}

        {/* Intersection Plus Elements */}
        {Array.from({ length: gridRows - 1 }).map((_, rIdx) => {
          const topPercent = ((rIdx + 1) / gridRows) * 100;
          return (
            <div
              key={rIdx}
              className="absolute hidden md:block pointer-events-none z-10"
              style={{
                left: "50%",
                top: `${topPercent}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <line
                  x1="5"
                  y1="0"
                  x2="5"
                  y2="10"
                  stroke="#242424"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="5"
                  x2="10"
                  y2="5"
                  stroke="#242424"
                  strokeWidth="1"
                />
              </svg>
            </div>
          );
        })}
      </div>
      <div style={{ height: "10vh" }} />
    </section>
  );
}

/* ================= FOOTER PANEL SLIDER Reveal ================= */
interface FooterPanelProps {
  progress: MotionValue<number>;
  weight: number;
}

function FooterPanel({ progress, weight }: FooterPanelProps) {
  const offset = (1 - weight) * 0.4;
  const y = useTransform(progress, [offset, offset + 0.6], [0, -450]);
  return (
    <motion.div className="flex-1 bg-[#f7f1ed]" style={{ y, height: 450 }} />
  );
}

/* ================= FOOTER SECTION COMPONENT ================= */
function FooterSection({ skipAnim = false }: { skipAnim?: boolean }) {
  const footerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const isMobile = useIsMobile();

  const { scrollYProgress: startProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "start start"],
  });

  const { scrollYProgress: endProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const parallaxY = useTransform(
    endProgress,
    [0, 1],
    [isMobile ? "-30%" : "-60%", "0%"],
  );

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={footerRef}
      id="footer"
      className="relative z-10 flex w-full flex-col overflow-hidden"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at 55% 45%, #a65f1c 0%, #96571a 25%, #81410c 50%, #5b2804 75%, #3a1802 100%)",
      }}
    >
      {/* Background Dot Grid */}
      <motion.div className="absolute inset-0" style={{ y: parallaxY }}>
        <DotGrid interactive={false} dotColor={[85, 45, 18]} />
      </motion.div>

      {/* Slide-down vertical panel columns */}
      <div
        className="absolute top-0 left-0 z-10 flex w-full overflow-hidden pointer-events-none"
        style={{ height: 450 }}
      >
        {Array.from({ length: 5 }).map((_, idx) => (
          <FooterPanel
            key={idx}
            progress={startProgress}
            weight={getGaussianWeight(idx)}
          />
        ))}
      </div>

      {/* Main Content inside Parallax Wrapper */}
      <motion.div
        className="relative z-3 flex flex-1 flex-col px-2 md:px-[5%]"
        style={{ y: parallaxY }}
      >
        <div className="relative flex flex-1 items-center justify-center">
          {/* Faded Background Text */}
          <div className="absolute inset-0 z-2 flex items-center justify-center opacity-10 md:opacity-20">
            <div className="w-[150%] md:w-[85%]">
              <SignatureText
                className="w-full"
                fontSize="clamp(120px, 18vw, 150px)"
                lines={rq}
                fitWidth={true}
                rollIn={inView}
                rollDelay={0.5}
                autoSweep={false}
                hoverEnabled={true}
                color="#f7f1ed"
              />
            </div>
          </div>

          {/* Interactive Particle Portrait */}
          <div
            className="relative z-5 pointer-events-none"
            style={{
              width: "clamp(259px, 32vw, 621px)",
              height: "clamp(285px, 45vh, 931px)",
            }}
          >
            <ParticlePortrait
              src="/footer_portrait.webp"
              trigger={inView}
              delay={0.5}
              scatter={160}
            />
          </div>
        </div>

        {/* Center Divider Border */}
        <div className="relative z-3 flex w-full" style={{ height: 1 }}>
          <motion.div
            style={{
              width: "50%",
              height: 1,
              backgroundColor: "#ACACAC",
              transformOrigin: "left center",
            }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.7, delay: 1.8, ease: rG }}
          />
          <motion.div
            style={{
              width: "50%",
              height: 1,
              backgroundColor: "#ACACAC",
              transformOrigin: "right center",
            }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.7, delay: 1.8, ease: rG }}
          />
        </div>

        {/* Socials & Copyright Info */}
        <div
          className="relative px-0 md:px-[clamp(16px,4vh,56px)] animate-footer-info"
          style={{
            paddingTop: "clamp(12px, 3vh, 56px)",
            paddingBottom: "clamp(12px, 3vh, 56px)",
          }}
        >
          <div className="flex flex-col items-center gap-4 md:gap-8 md:flex-row md:items-end md:justify-between">
            {/* Let's build... */}
            <div className="text-center md:text-left">
              <p
                style={{
                  fontFamily: "'Aeonik TRIAL', sans-serif",
                  fontSize: "clamp(16px, 2vw, 48px)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.2,
                  color: "#f7f1ed",
                }}
              >
                <SlideUpChar
                  text="Let's build something"
                  play={inView}
                  delay={1.8}
                />
              </p>
              <div
                style={{
                  fontFamily: "'Trobika', sans-serif",
                  fontSize: "clamp(32px, 3.8vw, 88px)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  color: "#f7f1ed",
                  textTransform: "uppercase",
                  marginTop: 9,
                }}
              >
                <SlideUpChar
                  text="meaningful"
                  play={inView}
                  delay={1.92}
                  className="justify-center md:justify-start"
                  style={{ display: "flex" }}
                />
                <SlideUpChar
                  text="and memorable"
                  play={inView}
                  delay={2.04}
                  className="justify-center md:justify-start"
                  style={{ display: "flex" }}
                />
              </div>
            </div>

            {/* Reach out... */}
            <div className="flex flex-col items-center md:items-end">
              <p
                className="justify-center md:justify-end"
                style={{
                  fontFamily: "'Aeonik TRIAL', sans-serif",
                  fontSize: "clamp(18px, 1.25vw, 24px)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  color: "#f7f1ed",
                  marginBottom: 20,
                  display: "flex",
                }}
              >
                <SlideUpChar text="Reach out" play={inView} delay={1.8} />
              </p>
              <div
                className="justify-center md:justify-end"
                style={{ display: "flex", gap: 20 }}
              >
                <SlideUpWrapper play={inView} delay={2.1}>
                  <Link
                    href="https://www.instagram.com/_.kumbidii._/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={48} color="#f7f1ed" strokeWidth={2} />
                  </Link>
                </SlideUpWrapper>
                <SlideUpWrapper play={inView} delay={2.2}>
                  <Link
                    href="https://www.linkedin.com/in/pariweshh/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin size={48} color="#f7f1ed" strokeWidth={2} />
                  </Link>
                </SlideUpWrapper>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Text */}
          <div
            className="flex flex-row items-center w-full px-6 md:px-0"
            style={{ marginTop: "clamp(20px, 6vh, 120px)", opacity: 0.6 }}
          >
            <motion.p
              className="flex-1 text-left"
              style={{
                fontFamily: "'Aeonik TRIAL', sans-serif",
                fontSize: "clamp(12px, 1.25vw, 24px)",
                letterSpacing: "-0.03em",
                color: "#f7f1ed",
                lineHeight: 1,
              }}
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.5, delay: rD, ease: rG }}
            >
              Designed in <span style={{ fontWeight: 700 }}>Figma</span>
            </motion.p>
            <motion.p
              className="flex-1 text-right"
              style={{
                fontFamily: "'Aeonik TRIAL', sans-serif",
                fontSize: "clamp(12px, 1.25vw, 24px)",
                letterSpacing: "-0.03em",
                color: "#f7f1ed",
                lineHeight: 1,
              }}
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.5, delay: rD + 0.3, ease: rG }}
            >
              Created with <span style={{ fontWeight: 700 }}>Claude Code</span>
            </motion.p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ================= SLIDE UP CHAR COMPONENT ================= */
interface SlideUpCharProps {
  text: string;
  play: boolean;
  delay: number;
  className?: string;
  style?: React.CSSProperties;
}

function SlideUpChar({
  text,
  play,
  delay,
  className = "",
  style = {},
}: SlideUpCharProps) {
  return (
    <span
      className={className}
      style={{ display: "inline-flex", ...style, overflow: "hidden" }}
    >
      {text.split("").map((char, o) => (
        <motion.span
          key={o}
          initial={{ y: "110%" }}
          animate={play ? { y: "0%" } : { y: "110%" }}
          transition={{ duration: 0.7, delay: delay + 0.03 * o, ease: rG }}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/* ================= SLIDE UP WRAPPER COMPONENT ================= */
interface SlideUpWrapperProps {
  play: boolean;
  delay: number;
  children: React.ReactNode;
}

function SlideUpWrapper({ play, delay, children }: SlideUpWrapperProps) {
  return (
    <span style={{ display: "inline-flex", overflow: "hidden" }}>
      <motion.span
        initial={{ y: "110%" }}
        animate={play ? { y: "0%" } : { y: "110%" }}
        transition={{ duration: 0.7, delay, ease: rG }}
        style={{ display: "inline-flex" }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ================= MAIN HOME PAGE WRAPPER ================= */
export default function Home() {
  const badgesRef = useRef<HTMLDivElement | null>(null);
  const isBadgesInView = useInView(badgesRef, { once: true, amount: 0.5 });

  const [skipAnim, setSkipAnim] = useState(false);
  const winHeight = useWindowHeight(800);

  const { scrollY } = useScroll();
  const mobileOverlayOpacity = useTransform(
    scrollY,
    [0, 0.4 * winHeight],
    [1, 0],
  );

  useEffect(() => {
    // One-shot read of a navigation flag from sessionStorage on mount.
    // SSR can't know this value, so state must update after mount (reading it
    // in a useState initializer would cause a hydration mismatch and run a
    // side effect during render). This is a legitimate external-system read.
    if (sessionStorage.getItem("animationsPlayed") === "true") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSkipAnim(true);
      sessionStorage.removeItem("animationsPlayed");
    }
  }, []);

  const lineAnimTransition = skipAnim
    ? { duration: 0 }
    : { duration: 2, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      {/* Fixed Vertical Borders */}
      <motion.div
        className="fixed left-4 md:left-[5%] top-0 bottom-0 w-px bg-[#ACACAC] z-50 origin-top"
        initial={skipAnim ? { scaleY: 1 } : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={lineAnimTransition}
      />
      <motion.div
        className="fixed right-4 md:right-[5%] top-0 bottom-0 w-px bg-[#ACACAC] z-50 origin-top"
        initial={skipAnim ? { scaleY: 1 } : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={lineAnimTransition}
      />

      {/* Parallax Yellow Background under everything */}
      <ParallaxBackground />

      {/* Mobile Fade-out Overlay */}
      <motion.div
        className="md:hidden fixed inset-0 bg-[#f7f1ed] z-2 pointer-events-none"
        style={{ opacity: mobileOverlayOpacity }}
      />

      <main className="relative z-10 w-full">
        {/* Hero Section */}
        <HeroSection skipAnim={skipAnim} />

        {/* Panel Slider Split */}
        <PanelSlider />

        {/* Sub-title Badges Section */}
        <div ref={badgesRef} className="relative h-[80svh] md:h-[130vh] w-full">
          <div className="h-[10svh] md:h-[10vh]" />
          <div className="sticky top-[80svh] md:top-2/3 -translate-y-1/2 z-3 flex flex-col md:flex-row items-center justify-center md:justify-between gap-6 md:gap-0 w-full px-[5%] md:px-[8%] pointer-events-none">
            {["Full Stack Developer", "AI Engineer", "Agentic Systems"].map(
              (text, idx) => (
                <motion.span
                  key={text}
                  className="bg-[#242424] text-white text-[24px] md:text-[32px] lg:text-[24px] xl:text-[28px] 2xl:text-[32px] px-2.5 md:px-5 lg:px-3.5 lg:py-1.5 xl:px-4 xl:py-2 2xl:px-5 py-1.25 md:py-2.5 2xl:py-2.5 rounded-full whitespace-nowrap"
                  style={{ fontFamily: "'Aeonik TRIAL', sans-serif" }}
                  initial={
                    skipAnim ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                  }
                  animate={
                    skipAnim || isBadgesInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 30 }
                  }
                  transition={
                    skipAnim
                      ? { duration: 0 }
                      : {
                          duration: 0.4,
                          delay: 0.55 + 0.15 * idx,
                          ease: "easeOut",
                        }
                  }
                >
                  {text}
                </motion.span>
              ),
            )}
          </div>
        </div>

        {/* Experience Section */}
        <ExperienceSection />

        {/* Showcase Section */}
        <ShowcaseSection />

        {/* Works Grid Section */}
        <WorksSection skipAnim={skipAnim} />

        {/* Footer Section */}
        <FooterSection skipAnim={skipAnim} />
      </main>

      {/* Floating Bottom Navigation Menu */}
      <FloatingMenu />
    </>
  );
}
