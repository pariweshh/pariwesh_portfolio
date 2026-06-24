"use client";

import React from "react";
import { ChevronLeft, ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { TransitionLink } from "@/components/PageTransition";

export default function WorkDetailClient() {
  const lenis = useLenis();

  const handleScrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBackToProjects = () => {
    sessionStorage.setItem("animationsPlayed", "true");
  };

  return (
    <div className="flex items-center justify-between pb-10 md:pb-20">
      <div className="flex items-center gap-2 md:gap-4">
        <TransitionLink
          href="/#works"
          onClick={handleBackToProjects}
          className="pill-hover inline-flex items-center gap-2 md:gap-4 rounded-full border border-[#242424] text-[#242424] p-[8px] md:px-[16px] md:py-[12px] transition-colors"
          style={{ fontFamily: "var(--font-aeonik), sans-serif", letterSpacing: "-0.02em", lineHeight: 1 }}
        >
          <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
          <span className="text-[10px] md:text-[16px]">Go back to projects</span>
        </TransitionLink>
      </div>

      <button
        onClick={handleScrollToTop}
        className="pill-hover inline-flex items-center gap-2 md:gap-4 rounded-full border border-[#242424] text-[#242424] p-[8px] md:px-[16px] md:py-[12px] transition-colors"
        style={{ fontFamily: "var(--font-aeonik), sans-serif", letterSpacing: "-0.02em", lineHeight: 1 }}
      >
        <ArrowUp className="w-4 h-4 md:w-5 md:h-5" />
        <span className="text-[10px] md:text-[16px]">Scroll to top</span>
      </button>
    </div>
  );
}
