"use client";

import React, { useRef, useEffect, useState, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Float, useTexture } from "@react-three/drei";
import * as THREE from "three";

// Preload GLB models to improve LCP/performance
useGLTF.preload("/claude.glb");
useGLTF.preload("/react_logo.glb");
useGLTF.preload("/node.glb");

interface MouseCoords {
  x: number;
  y: number;
}

interface FloatingProps {
  launched: boolean;
  mouse: React.MutableRefObject<MouseCoords>;
  type: "claude" | "react" | "node";
}

// Context loss helper to manage WebGL context issues gracefully
function ContextLossHandler() {
  const { gl } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    const handleContextRestored = () => {
      gl.forceContextRestore();
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
    };
  }, [gl]);

  return null;
}

/* ================= CLAUDE MODEL SCENE ================= */
function ClaudeScene({ launched, mouse, isMobile }: { launched: boolean; mouse: React.MutableRefObject<MouseCoords>; isMobile: boolean }) {
  const { scene } = useGLTF("/claude.glb");
  const groupRef = useRef<THREE.Group | null>(null);
  
  // Animation state tracking
  const animState = useRef({ elapsed: 0, settled: false });
  const mouseLerped = useRef({ x: 0, y: 0 });

  // Clone and style model
  const styledScene = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#e89478"), // Peach/terracotta color
          roughness: 0.4,
          metalness: 0.1,
          transparent: true,
          opacity: 1,
        });
      }
    });
    return cloned;
  }, [scene]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // Constant slow rotation around Y
    group.rotation.y += 0.5 * delta;

    const stateRef = animState.current;
    
    // Entry animation: bounce drop
    if (!stateRef.settled && launched) {
      stateRef.elapsed += delta;
      const progress = Math.min(stateRef.elapsed / 2, 1);
      const easeOutQuint = 1 - Math.pow(1 - progress, 5);
      
      // Animate Y position from -8 to 0
      group.position.y = -8 + 8 * easeOutQuint;

      // Small bounce on X and Z axes
      const peak = progress < 0.3 ? progress / 0.3 : Math.max(0, 1 - (progress - 0.3) / 0.7);
      const easeCubicBounce = peak * peak * (3 - 2 * peak);
      group.rotation.z = 0.3 * easeCubicBounce;
      group.rotation.x = -0.2 + 0.5 * easeCubicBounce;

      if (progress >= 1) {
        group.position.y = 0;
        group.rotation.z = 0;
        group.rotation.x = -0.2;
        stateRef.settled = true;
      }
    }

    // Interactive mouse shift
    if (stateRef.settled && mouse.current) {
      const targetX = 0.03 * mouse.current.x;
      const targetY = 0.03 * mouse.current.y;
      
      mouseLerped.current.x += (targetX - mouseLerped.current.x) * 0.05;
      mouseLerped.current.y += (targetY - mouseLerped.current.y) * 0.05;

      group.position.x = mouseLerped.current.x;
      group.position.y = mouseLerped.current.y;
    }
  });

  return (
    <Float speed={4} rotationIntensity={0.25} floatIntensity={0.35}>
      <group
        ref={groupRef}
        scale={isMobile ? 0.35 : 0.6}
        position={[0, -4, 0]}
        rotation={[-0.2, Math.PI, 0]}
      >
        <primitive object={styledScene} />
      </group>
    </Float>
  );
}

/* ================= REACT MODEL SCENE ================= */
function ReactScene({ launched, mouse, isMobile }: { launched: boolean; mouse: React.MutableRefObject<MouseCoords>; isMobile: boolean }) {
  const { scene } = useGLTF("/react_logo.glb");
  const groupRef = useRef<THREE.Group | null>(null);
  
  const animState = useRef({ elapsed: 0, settled: false });
  const mouseLerped = useRef({ x: 0, y: 0 });

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // Constant slow rotation around Y
    group.rotation.y += 0.4 * delta;

    const stateRef = animState.current;
    
    // Entry animation: bounce drop
    if (!stateRef.settled && launched) {
      stateRef.elapsed += delta;
      const progress = Math.min(stateRef.elapsed / 3, 1);
      const easeOutSextic = 1 - Math.pow(1 - progress, 6);
      
      // Animate Y position from -8 to 0
      group.position.y = -8 + 8 * easeOutSextic;

      // Small bounce rotation
      const peak = progress < 0.3 ? progress / 0.3 : Math.max(0, 1 - (progress - 0.3) / 0.7);
      const easeCubicBounce = peak * peak * (3 - 2 * peak);
      group.rotation.z = -(0.3 * easeCubicBounce);
      group.rotation.x = -0.2 + 0.5 * easeCubicBounce;

      if (progress >= 1) {
        group.position.y = 0;
        group.rotation.z = 0;
        group.rotation.x = -0.2;
        stateRef.settled = true;
      }
    }

    // Interactive mouse shift
    if (stateRef.settled && mouse.current) {
      const targetX = 0.03 * mouse.current.x;
      const targetY = 0.03 * mouse.current.y;
      
      mouseLerped.current.x += (targetX - mouseLerped.current.x) * 0.05;
      mouseLerped.current.y += (targetY - mouseLerped.current.y) * 0.05;

      group.position.x = mouseLerped.current.x;
      group.position.y = mouseLerped.current.y;
    }
  });

  return (
    <Float speed={3.5} rotationIntensity={0.25} floatIntensity={0.35}>
      <group
        ref={groupRef}
        scale={isMobile ? 0.3 : 0.45}
        position={[0, -4, 0]}
        rotation={[-0.2, Math.PI, 0]}
      >
        <primitive object={clonedScene} />
      </group>
    </Float>
  );
}

/* ================= NODE MODEL SCENE ================= */
function NodeScene({ launched, mouse, isMobile }: { launched: boolean; mouse: React.MutableRefObject<MouseCoords>; isMobile: boolean }) {
  const { scene } = useGLTF("/node.glb");
  const groupRef = useRef<THREE.Group | null>(null);
  
  const animState = useRef({ elapsed: 0, settled: false });
  const mouseLerped = useRef({ x: 0, y: 0 });

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    // Constant slow rotation around Y
    group.rotation.y += 0.4 * delta;

    const stateRef = animState.current;
    
    // Entry animation: bounce drop
    if (!stateRef.settled && launched) {
      stateRef.elapsed += delta;
      const progress = Math.min(stateRef.elapsed / 3, 1);
      const easeOutSextic = 1 - Math.pow(1 - progress, 6);
      
      // Animate Y position from -8 to 0
      group.position.y = -8 + 8 * easeOutSextic;

      // Small bounce rotation
      const peak = progress < 0.3 ? progress / 0.3 : Math.max(0, 1 - (progress - 0.3) / 0.7);
      const easeCubicBounce = peak * peak * (3 - 2 * peak);
      group.rotation.z = -(0.3 * easeCubicBounce);
      group.rotation.x = -0.2 + 0.5 * easeCubicBounce;

      if (progress >= 1) {
        group.position.y = 0;
        group.rotation.z = 0;
        group.rotation.x = -0.2;
        stateRef.settled = true;
      }
    }

    // Interactive mouse shift
    if (stateRef.settled && mouse.current) {
      const targetX = 0.03 * mouse.current.x;
      const targetY = 0.03 * mouse.current.y;
      
      mouseLerped.current.x += (targetX - mouseLerped.current.x) * 0.05;
      mouseLerped.current.y += (targetY - mouseLerped.current.y) * 0.05;

      group.position.x = mouseLerped.current.x;
      group.position.y = mouseLerped.current.y;
    }
  });

  return (
    <Float speed={3.5} rotationIntensity={0.25} floatIntensity={0.35}>
      <group
        ref={groupRef}
        scale={isMobile ? 2.8 : 4.0}
        position={[0, -4, 0]}
        rotation={[-0.2, Math.PI, 0]}
      >
        <primitive object={clonedScene} />
      </group>
    </Float>
  );
}

/* ================= MAIN CONTAINER WRAPPER ================= */
export default function Floating3DObject({ launched, mouse, type }: FloatingProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Setup responsiveness breakpoints
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1024);
      setIsDesktop(w >= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Intersection observer to pause rendering loop when section is scrolled out of viewport
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  // Determine standard styles based on type and screen sizes
  const getContainerStyle = () => {
    if (type === "claude") {
      if (isMobile) {
        return {
          position: "absolute" as const,
          top: "-53.8%",
          left: "70.7%",
          width: "200vw",
          height: "163.8%",
          transform: "translateX(-50%)",
          zIndex: 10,
          pointerEvents: "none" as const,
        };
      }
      return {
        position: "absolute" as const,
        top: "-40%",
        right: isTablet ? "10%" : "15%",
        width: isTablet ? "250px" : "300px",
        height: "150%",
        zIndex: 1,
        pointerEvents: "none" as const,
      };
    } else if (type === "react") {
      // Formerly node's position (bottom-center)
      if (isMobile) {
        return {
          position: "absolute" as const,
          top: "79.5%",
          left: "46%",
          transform: "translate(-50%, -50%)",
          width: "48vw",
          height: "48vw",
          zIndex: 20,
          pointerEvents: "none" as const,
        };
      }
      return {
        position: "absolute" as const,
        bottom: "10%",
        left: "50%",
        transform: "translateX(-50%)",
        width: isTablet ? "200px" : "250px",
        height: isTablet ? "200px" : "250px",
        zIndex: 20,
        pointerEvents: "none" as const,
      };
    } else {
      // node - Formerly react's position (top-left)
      if (isMobile) {
        return {
          position: "absolute" as const,
          top: "-73.4%",
          left: "14%",
          width: "80vw",
          height: "183.4%",
          transform: "translateX(-50%)",
          zIndex: 20,
          pointerEvents: "none" as const,
        };
      }
      return {
        position: "absolute" as const,
        top: "-20%",
        left: isTablet ? "4%" : "8%",
        width: isTablet ? "250px" : "300px",
        height: "130%",
        zIndex: 20,
        pointerEvents: "none" as const,
      };
    }
  };

  const getCameraProps = () => {
    if (type === "claude") return { position: [0, 0, 9] as [number, number, number], fov: 30 };
    if (type === "react") return { position: [0, 0, 7.8] as [number, number, number], fov: 30 };
    return { position: [0, 0, 6] as [number, number, number], fov: 30 };
  };

  return (
    <div ref={containerRef} style={getContainerStyle()}>
      <Canvas
        camera={getCameraProps()}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        frameloop={isIntersecting ? "always" : "never"}
        style={{ pointerEvents: "none" }}
        events={() => ({
          // Events are disabled (enabled: false) and connect is a no-op, so
          // R3F never reads `handlers`; omitting it keeps the EventManager
          // type satisfied without stubbing every pointer handler.
          enabled: false,
          priority: 0,
          compute: () => {},
          connected: undefined,
          update: () => {},
          connect: () => {},
          disconnect: () => {},
        })}
      >
        <ContextLossHandler />
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 5, 2]} intensity={1} />
        <directionalLight position={[-3, -3, 2]} intensity={0.4} />
        
        <Suspense fallback={null}>
          {type === "claude" && (
            <ClaudeScene launched={launched} mouse={mouse} isMobile={isMobile} />
          )}
          {type === "react" && (
            <ReactScene launched={launched} mouse={mouse} isMobile={isMobile} />
          )}
          {type === "node" && (
            <NodeScene launched={launched} mouse={mouse} isMobile={isMobile} />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
