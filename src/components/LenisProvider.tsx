"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";

function LenisBinder() {
  const lenis = useLenis();
  useEffect(() => {
    if (lenis && typeof window !== "undefined") {
      (window as any).lenis = lenis;
    }
  }, [lenis]);
  return null;
}

export default function LenisProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      <LenisBinder />
      {children}
    </ReactLenis>
  );
}
