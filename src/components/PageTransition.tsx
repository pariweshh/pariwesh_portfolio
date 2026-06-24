"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";

// Helper to trigger the transition programmatically
export function triggerPageTransition() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("page-transition-start"));
  }
}

// Custom link component to intercept navigation and trigger transition
interface TransitionLinkProps {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function TransitionLink({ href, className, style, children, onClick }: TransitionLinkProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }
    
    // Check if it's a hash link on the same page
    if (href.startsWith("#") || (href.startsWith("/#") && typeof window !== "undefined" && window.location.pathname === "/")) {
      return;
    }
    
    e.preventDefault();
    
    if (typeof window !== "undefined") {
      const lenis = (window as any).lenis;
      const scrollY = (lenis && typeof lenis.scroll === "number") ? lenis.scroll : (window.scrollY ?? 0);
      sessionStorage.setItem("scrollY", scrollY.toString());
      sessionStorage.setItem("animationsPlayed", "true");
    }
    
    triggerPageTransition();
    
    setTimeout(() => {
      router.push(href);
    }, 900);
  };

  return (
    <a href={href} onClick={handleClick} className={className} style={style}>
      {children}
    </a>
  );
}

// Global overlay component to be rendered in RootLayout
export function PageTransitionOverlay() {
  const pathname = usePathname();
  const [transitionState, setTransitionState] = useState<"idle" | "enter" | "exit">("idle");
  const isPopStateRef = useRef(false);

  const trigger = useCallback(() => {
    setTransitionState("enter");
    setTimeout(() => {
      setTransitionState("exit");
    }, 1100);
    setTimeout(() => {
      setTransitionState("idle");
    }, 2000);
  }, []);

  useEffect(() => {
    const handleTransitionStart = () => trigger();
    window.addEventListener("page-transition-start", handleTransitionStart);
    return () => window.removeEventListener("page-transition-start", handleTransitionStart);
  }, [trigger]);

  // Handle browser back/forward buttons (popstate)
  useEffect(() => {
    isPopStateRef.current = false;
    // Push a duplicate history state so we can intercept back navigation and play the transition
    window.history.pushState({ ...window.history.state, intercepted: true }, "", pathname);

    const handlePopState = () => {
      if (!isPopStateRef.current) {
        window.history.pushState({ ...window.history.state, intercepted: true }, "", pathname);
        sessionStorage.setItem("animationsPlayed", "true");
        isPopStateRef.current = true;
        trigger();
        setTimeout(() => {
          window.history.go(-2);
        }, 900);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [pathname, trigger]);

  return (
    <motion.div
      animate={
        transitionState === "enter"
          ? { y: "0%" }
          : transitionState === "exit"
          ? { y: "-100%" }
          : { y: "100%" }
      }
      transition={
        transitionState === "idle"
          ? { duration: 0 }
          : { duration: 0.9, ease: [0.76, 0, 0.24, 1] }
      }
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "radial-gradient(circle at 55% 45%, #a65f1c 0%, #96571a 25%, #81410c 50%, #5b2804 75%, #3a1802 100%)",
        pointerEvents: transitionState === "enter" ? "all" : "none",
        visibility: transitionState === "idle" ? "hidden" : "visible",
      }}
    />
  );
}
