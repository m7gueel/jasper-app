export function JasperMarkIcon({ className, size = 20 }: { className?: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 23 22"
      width={size}
      height={size}
      className={className}
    >
      <path
        d="M11.75 1L14.84 7.26L21.75 8.27L16.75 13.14L17.93 20.02L11.75 16.77L5.57 20.02L6.75 13.14L1.75 8.27L8.66 7.26L11.75 1Z"
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
