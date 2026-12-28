"use client";

import { useEffect, useState } from "react";

const LABELS = { idle: "Copy", copied: "Copied", failed: "Select it to copy" };

export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<keyof typeof LABELS>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${text}`}
        className="min-h-[44px] min-w-[72px] rounded-lg px-3.5 text-sm text-accent transition hover:bg-tint active:scale-[0.97]"
      >
        {LABELS[state]}
      </button>
      <span role="status" className="sr-only">
        {state === "idle" ? "" : LABELS[state]}
      </span>
    </>
  );
}
