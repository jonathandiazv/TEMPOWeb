export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="var(--color-terra)" />
        <path
          d="M16 8v8.5l5.5 3.5"
          stroke="var(--color-cream)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight">
        tempo
      </span>
    </span>
  );
}
