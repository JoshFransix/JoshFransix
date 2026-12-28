"use client";

import { useEffect, useRef } from "react";
import { createSwarm } from "./engine";

export default function Swarm() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current) return;
    // Without a context the page is complete as it stands.
    const context = canvas.current.getContext("webgl2", {
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    if (context) return createSwarm(context);
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-lvh w-full"
    />
  );
}
