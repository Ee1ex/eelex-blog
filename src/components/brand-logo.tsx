export function BrandLogo() {
  return (
    <span
      aria-hidden="true"
      className="eelex-brand-logo inline-flex items-center justify-center text-accent transition-transform duration-200 group-hover:-translate-y-0.5"
    >
      <svg
        fill="none"
        height="30"
        viewBox="0 0 48 30"
        width="48"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          fill="currentColor"
          height="29"
          rx="8.5"
          stroke="currentColor"
          strokeOpacity="0.14"
          width="47"
          x="0.5"
          y="0.5"
        />
        <rect
          height="24"
          rx="6"
          stroke="var(--eelex-color-canvas)"
          strokeOpacity="0.28"
          strokeWidth="0.9"
          width="42"
          x="3"
          y="3"
        />
        <path
          d="M14.5 10.5H8.8V19.5H14.5M8.8 15H13.4"
          stroke="var(--eelex-color-canvas)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M19.8 10.5V19.5H25.2"
          stroke="var(--eelex-color-canvas)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M29.8 10.5L36.2 19.5M36.2 10.5L29.8 19.5"
          stroke="var(--eelex-color-canvas)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M40.5 6.8L41.2 8.3L42.7 9L41.2 9.7L40.5 11.2L39.8 9.7L38.3 9L39.8 8.3L40.5 6.8Z"
          fill="var(--eelex-color-canvas)"
          fillOpacity="0.9"
        />
      </svg>
    </span>
  );
}
