/* Logo TEMPO : un plateau, une assiette et un verre, en trait. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-end gap-2 ${className}`}>
      <svg
        viewBox="7 18 106 33"
        className="h-9 w-auto text-terra"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 48 H110" />
        <path d="M18 40 H66 M30 40 L34 46.5 H50 L54 40" />
        <path d="M30 36.5 H35 M39.5 36.5 H44.5 M49 36.5 H54 M36.5 32 H47.5" />
        <path d="M79 22 L80.5 46.5 H94.5 L96 22" />
      </svg>
      <span className="font-display text-2xl font-semibold leading-none tracking-tight">tempo</span>
    </span>
  );
}
