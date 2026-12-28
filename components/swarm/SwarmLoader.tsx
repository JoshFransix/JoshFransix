"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const loadSwarm = () => import("./Swarm");
const Swarm = dynamic(loadSwarm, { ssr: false });

/** Brings the particles in as early as it can, because they write the headline. */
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
    if (reduced || !("WebGL2RenderingContext" in window)) return;
    let cancelled = false;
    // The word is drawn from its font, so both have to be here.
    Promise.all([loadSwarm(), document.fonts.ready]).then(
      () => {
        if (!cancelled) setReady(true);
      },
      () => {},
    );
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  return ready && !reduced ? <Swarm /> : null;
}
