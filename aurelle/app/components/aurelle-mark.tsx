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
      role="img"
      aria-label="AURELLE monogram"
      focusable="false"
    >
      <circle cx="24" cy="24" r="21.2" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="24" cy="24" r="18.5" stroke="currentColor" strokeWidth="0.35" opacity="0.45" />
      <path
        d="M13.4 35.2L23.95 10.8L34.6 35.2M17.4 26.1H30.6"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M20.8 35.2H27.2" stroke="currentColor" strokeWidth="0.8" />
      <path d="M24 6.1L25.15 8.25L24 10.4L22.85 8.25L24 6.1Z" fill="currentColor" />
      <path d="M39.2 24L40.3 24.8L39.2 25.6L38.1 24.8L39.2 24Z" fill="currentColor" opacity="0.7" />
      <path d="M8.8 24L9.9 24.8L8.8 25.6L7.7 24.8L8.8 24Z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
