export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`h-[0.75em] w-[0.75em] flex-none fill-none stroke-current stroke-[1.5] ${className}`}
    >
      <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
    </svg>
  );
}
