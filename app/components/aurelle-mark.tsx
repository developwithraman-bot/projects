type AurelleMarkProps = { className?: string; size?: number };

export default function AurelleMark({ className, size = 38 }: AurelleMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="24" r="21.25" stroke="currentColor" strokeWidth="0.8" />
      <path d="M13.5 34.5L24 12.5L34.5 34.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M17.7 27.2H30.3" stroke="currentColor" strokeWidth="0.9" />
      <path d="M21.1 34.5H26.9" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}
