"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Swarm = dynamic(() => import("./Swarm"), { ssr: false });

const hasWebGL = () => {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
};

/** Brings the particles in once the page has loaded and gone quiet. */
export function SwarmLoader() {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    const start = async () => {
      await document.fonts.ready;
      if (!cancelled && hasWebGL()) setReady(true);
    };
    const whenQuiet = () => {
      if ("requestIdleCallback" in window) {
        requestIdleCallback(start, { timeout: 2000 });
      } else {
        setTimeout(start, 200);
      }
    };

    if (document.readyState === "complete") whenQuiet();
    else window.addEventListener("load", whenQuiet, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", whenQuiet);
    };
  }, [reduced]);

  return ready && !reduced ? <Swarm /> : null;
}
