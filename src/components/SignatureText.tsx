"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";

interface SignatureTextProps {
  className?: string;
  fontSize?: string;
  rollIn?: boolean;
  rollDelay?: number;
  hoverEnabled?: boolean;
  autoSweep?: boolean;
  lines?: string[];
  fitWidth?: boolean;
  color?: string;
}

const defaultLines = ["NITHIN M", "WARRIER"];

export default function SignatureText({
  className = "",
  fontSize = "15.8vw",
  rollIn = false,
  rollDelay = 0,
  hoverEnabled = true,
  autoSweep = true,
  lines = defaultLines,
  fitWidth = false,
  color = "#242424",
}: SignatureTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  // Create structured word-character tracking
  const stringifiedLines = lines.join("|");
  const wordsMapping = useMemo(() => {
    const mapping = [];
    let absoluteIndex = 0;
    for (const line of lines) {
      // Split by spaces but preserve spaces in the array
      for (const word of line.split(/( )/)) {
        mapping.push({
          word,
          startIdx: absoluteIndex,
          endIdx: absoluteIndex + word.length - 1,
        });
        absoluteIndex += word.length;
      }
    }
    return mapping;
  }, [stringifiedLines]);

  const totalCharsCount = useMemo(() => {
    return lines.reduce((acc, line) => acc + line.length, 0);
  }, [stringifiedLines]);

  // Track values for canvas/letter animations using Float32Arrays for speed
  const targetInfluence = useRef(new Float32Array(0));
  const targetOffset = useRef(new Float32Array(0));
  const currentInfluence = useRef(new Float32Array(0));
  const currentOffset = useRef(new Float32Array(0));

  // (Re)allocate the Float32Arrays whenever the character count changes.
  // Done in an effect (not during render) so refs are never mutated mid-render.
  useEffect(() => {
    targetInfluence.current = new Float32Array(totalCharsCount);
    targetOffset.current = new Float32Array(totalCharsCount);
    currentInfluence.current = new Float32Array(totalCharsCount);
    currentOffset.current = new Float32Array(totalCharsCount);
  }, [totalCharsCount]);

  const rafId = useRef(0);
  const isAnimating = useRef(false);
  const animateRef = useRef<() => void>(() => {});
  const [isTransitionCompleted, setIsTransitionCompleted] = useState(false);
  const isHoverActive = useRef(true); // Tracks if mouse hover should override autoSweep
  const cachedElements = useRef<HTMLSpanElement[] | null>(null);
  const cachedRects = useRef<DOMRect[] | null>(null);
  const [fitFontSize, setFitFontSize] = useState<string | null>(null);

  const activeFontSize = fitWidth && fitFontSize ? fitFontSize : fontSize;

  // Retrieve elements matching letter indices
  const getElements = useCallback(() => {
    if (!cachedElements.current) {
      const elements = containerRef.current?.querySelectorAll("[data-idx]");
      if (!elements) return null;
      cachedElements.current = Array.from(elements) as HTMLSpanElement[];
    }
    return cachedElements.current;
  }, []);

  const clearRectCache = useCallback(() => {
    cachedRects.current = null;
  }, []);

  // Retrieve bounding rects for characters
  const getRects = useCallback(() => {
    if (!cachedRects.current) {
      const elements = getElements();
      if (!elements) return null;
      cachedRects.current = elements.map((el) => el.getBoundingClientRect());
    }
    return cachedRects.current;
  }, [getElements]);

  // Apply current visual states (transforms and outline text strokes) to DOM nodes
  const applyStyles = useCallback(() => {
    if (!isTransitionCompleted) return;
    const elements = getElements();
    if (!elements) return;

    for (const el of elements) {
      const idx = Number(el.dataset.idx);
      const influence = currentInfluence.current[idx];
      const offset = currentOffset.current[idx];
      const strokeWidth = 6 * influence;

      el.style.webkitTextStroke = strokeWidth > 0.1 ? `${strokeWidth}px #242424` : "";
      el.style.padding = `0 ${strokeWidth}px`;
      el.style.transform = `translate3d(${offset}px, 0px, 0px)`;
    }
  }, [getElements, isTransitionCompleted]);

  // Main animation frame interpolation loop (spring effect)
  const animate = useCallback(() => {
    let hasWork = false;
    
    // Slow recover speed (.08) if recovering to rest state, fast push speed (.3) if responding
    const restState = targetInfluence.current.every((val) => val === 0);
    const speed = restState ? 0.08 : 0.3;

    for (let i = 0; i < totalCharsCount; i++) {
      const diffInfluence = targetInfluence.current[i] - currentInfluence.current[i];
      const diffOffset = targetOffset.current[i] - currentOffset.current[i];

      if (Math.abs(diffInfluence) > 0.001 || Math.abs(diffOffset) > 0.01) {
        currentInfluence.current[i] += diffInfluence * speed;
        currentOffset.current[i] += diffOffset * speed;
        hasWork = true;
      } else {
        currentInfluence.current[i] = targetInfluence.current[i];
        currentOffset.current[i] = targetOffset.current[i];
      }
    }

    applyStyles();

    if (hasWork) {
      // Reschedule via a ref so the loop always picks up the latest closure
      // without `animate` having to reference itself before it is declared.
      rafId.current = requestAnimationFrame(animateRef.current);
    } else {
      isAnimating.current = false;
    }
  }, [applyStyles, totalCharsCount]);

  // Keep animateRef pointing at the latest animate for self-rescheduling rAF.
  useEffect(() => {
    animateRef.current = animate;
  }, [animate]);

  const startAnimationLoop = useCallback(() => {
    if (!isAnimating.current) {
      isAnimating.current = true;
      rafId.current = requestAnimationFrame(animate);
    }
  }, [animate]);

  // Recalculate font size dynamically to fit container width
  useEffect(() => {
    // When fitWidth is off, activeFontSize already ignores fitFontSize
    // (guarded by `fitWidth &&`), so no reset is needed here.
    if (!fitWidth) return;
    const container = containerRef.current;
    if (!container) return;

    const fitSize = () => {
      const linesEl = container.querySelectorAll("[data-line]");
      const firstChar = container.querySelector("[data-idx]");
      if (!linesEl.length || !firstChar) return;

      const containerWidth = container.clientWidth;
      let maxLineWidth = 0;
      linesEl.forEach((line) => {
        maxLineWidth = Math.max(maxLineWidth, (line as HTMLElement).offsetWidth);
      });

      if (containerWidth <= 0 || maxLineWidth <= 0) return;

      const currentSize = parseFloat(getComputedStyle(firstChar).fontSize);
      setFitFontSize(`${(containerWidth / maxLineWidth) * currentSize}px`);
    };

    requestAnimationFrame(fitSize);
    
    // Recalculate once fonts load
    if (document.fonts?.ready) {
      document.fonts.ready.then(fitSize);
    }

    const resizeObserver = new ResizeObserver(fitSize);
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [fitWidth, stringifiedLines, fontSize]);

  // Clean resize caches
  useEffect(() => {
    window.addEventListener("resize", clearRectCache);
    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("resize", clearRectCache);
    };
  }, [clearRectCache]);

  // Staggered roll-in entrance animation
  useEffect(() => {
    if (!rollIn || !containerRef.current) return;
    const elements = containerRef.current.querySelectorAll("[data-idx]") as NodeListOf<HTMLSpanElement>;

    elements.forEach((el) => {
      el.style.transform = "translate3d(0px, 100%, 0px)";
      el.style.transition = "none";
    });

    // Trigger reflow to apply initial transform
    containerRef.current.getBoundingClientRect();

    elements.forEach((el) => {
      const idx = Number(el.dataset.idx);
      el.style.transition = `transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${rollDelay + 0.04 * idx}s`;
      el.style.transform = "translate3d(0px, 0%, 0px)";
    });

    const timer = setTimeout(() => {
      setIsTransitionCompleted(true);
      cachedRects.current = null;
      elements.forEach((el) => {
        el.style.transition = "";
      });
    }, (rollDelay + 0.04 * totalCharsCount + 0.7) * 1000 + 100);

    return () => clearTimeout(timer);
  }, [rollIn, totalCharsCount, rollDelay]);

  // Calculate mouse interactions
  const handleInteraction = useCallback(
    (clientX: number, clientY: number) => {
      const elements = getElements();
      const rects = getRects();
      
      if (elements && rects) {
        targetInfluence.current.fill(0);
        targetOffset.current.fill(0);

        for (const word of wordsMapping) {
          if (word.word === " ") continue;
          
          const wordLength = word.endIdx - word.startIdx + 1;
          const rawOffsets: number[] = [];
          const rawInfluences: number[] = [];

          for (let i = word.startIdx; i <= word.endIdx; i++) {
            if (i >= rects.length) {
              rawOffsets.push(0);
              rawInfluences.push(0);
              continue;
            }

            const rect = rects[i];
            const charCenterX = rect.left + rect.width / 2;
            const charCenterY = rect.top + rect.height / 2;

            const dx = charCenterX - clientX;
            const dy = charCenterY - clientY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            // Interaction range is 3 times the width of the letter
            const maxRange = 3 * rect.width;

            if (dist < maxRange && dist > 0) {
              const influence = Math.max(0, 1 - dist / maxRange);
              const pushStrength = influence * influence * 3;
              // Push offset horizontally away from cursor
              rawOffsets.push((dx / dist) * pushStrength * 10); // scale displacement slightly
              rawInfluences.push(influence);
            } else {
              rawOffsets.push(0);
              rawInfluences.push(0);
            }
          }

          // Enforce monotonic displacements to prevent characters from overlapping/crossing paths
          const resolvedOffsets = (() => {
            const len = rawOffsets.length;
            if (len === 0) return [];
            const res = [...rawOffsets];
            
            // Left to right pass for positive offsets (pushed right)
            for (let e = 1; e < len; e++) {
              if (res[e - 1] > 0 && res[e] < res[e - 1]) {
                res[e] = res[e - 1];
              }
            }
            // Right to left pass for negative offsets (pushed left)
            for (let e = len - 2; e >= 0; e--) {
              if (res[e + 1] < 0 && res[e] > res[e + 1]) {
                res[e] = res[e + 1];
              }
            }
            return res;
          })();

          for (let i = 0; i < wordLength; i++) {
            const absoluteIdx = word.startIdx + i;
            targetInfluence.current[absoluteIdx] = rawInfluences[i];
            targetOffset.current[absoluteIdx] = resolvedOffsets[i];
          }
        }
        startAnimationLoop();
      }
    },
    [getElements, getRects, wordsMapping, startAnimationLoop]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      // Disable interaction on small screens/touch devices (width < 1000px)
      if (window.innerWidth < 1000 || !hoverEnabled) return;
      isHoverActive.current = false; // Mouse overrides autosweep
      handleInteraction(e.clientX, e.clientY);
    },
    [handleInteraction, hoverEnabled]
  );

  const handleMouseLeave = useCallback(() => {
    isHoverActive.current = true;
    targetInfluence.current.fill(0);
    targetOffset.current.fill(0);
    startAnimationLoop();
  }, [startAnimationLoop]);

  // AutoSweep effect: simulate virtual mouse cursor running across text
  useEffect(() => {
    if (!autoSweep || !containerRef.current) return;
    
    let rafIdAuto = 0;
    let startTimestamp = 0;

    const runSweep = (timestamp: number) => {
      if (!isHoverActive.current || !isTransitionCompleted) {
        startTimestamp = 0;
        rafIdAuto = requestAnimationFrame(runSweep);
        return;
      }

      if (!startTimestamp) {
        startTimestamp = timestamp;
      }

      const elapsed = timestamp - startTimestamp;

      // Initial delay of 1000ms before starting the first sweep
      if (elapsed < 1000) {
        rafIdAuto = requestAnimationFrame(runSweep);
        return;
      }

      // We run the sweep cycle every 8000ms (600ms sweep + 7400ms pause)
      const cycleTime = (elapsed - 1000) % 8000;

      const container = containerRef.current;
      if (!container) {
        rafIdAuto = requestAnimationFrame(runSweep);
        return;
      }

      if (cycleTime < 600) {
        const rect = container.getBoundingClientRect();
        // Virtual cursor moves horizontally from left to right along text midline
        const virtualX = rect.left + rect.width * (cycleTime / 600);
        const virtualY = rect.top + 0.5 * rect.height;
        handleInteraction(virtualX, virtualY);
      } else {
        // Clear push forces for the remaining pause duration
        targetInfluence.current.fill(0);
        targetOffset.current.fill(0);
        startAnimationLoop();
      }

      rafIdAuto = requestAnimationFrame(runSweep);
    };

    rafIdAuto = requestAnimationFrame(runSweep);
    return () => cancelAnimationFrame(rafIdAuto);
  }, [autoSweep, handleInteraction, startAnimationLoop, isTransitionCompleted]);

  let charGlobalCounter = 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ cursor: "default" }}
    >
      {lines.map((line, lineIdx) => {
        // Split line preserving spaces
        const lineTokens = line.split(/( )/);
        return (
          <div
            key={lineIdx}
            data-line={true}
            className="flex justify-center"
            style={{
              width: fitWidth ? "max-content" : undefined,
              margin: fitWidth ? "0 auto" : undefined,
              overflow: rollIn && !isTransitionCompleted ? "hidden" : "visible",
            }}
          >
            {lineTokens.map((token, tokenIdx) => {
              if (token === " ") {
                const absoluteCharIdx = String(charGlobalCounter++);
                return (
                  <span
                    key={absoluteCharIdx}
                    data-idx={absoluteCharIdx}
                    style={{
                      fontFamily: "var(--font-trobika), sans-serif",
                      fontSize: activeFontSize,
                      lineHeight: 1,
                      display: "inline-block",
                      whiteSpace: "pre",
                      transform: rollIn && !isTransitionCompleted ? "translateY(100%)" : undefined,
                    }}
                  >
                    {" "}
                  </span>
                );
              }

              const characters = token.split("").map((char) => ({
                char,
                idx: String(charGlobalCounter++),
              }));

              return (
                <span
                  key={`token-${tokenIdx}`}
                  style={{
                    display: "inline-block",
                    overflow: rollIn && !isTransitionCompleted ? "hidden" : "visible",
                  }}
                >
                  {characters.map(({ char, idx }) => (
                    <span
                      key={idx}
                      data-idx={idx}
                      style={{
                        fontFamily: "var(--font-trobika), sans-serif",
                        fontSize: activeFontSize,
                        lineHeight: 1,
                        letterSpacing: "-0.03em",
                        color: color,
                        display: "inline-block",
                        whiteSpace: "pre",
                        transform: rollIn && !isTransitionCompleted ? "translateY(100%)" : undefined,
                      }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
