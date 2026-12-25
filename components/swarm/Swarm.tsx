"use client";

import { useEffect, useRef } from "react";
import { createSwarm } from "./engine";

export default function Swarm() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;
    try {
      return createSwarm(canvas.current);
    } catch {
      // No usable WebGL. The page is complete without the swarm.
    }
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-lvh w-full"
    />
  );
}
