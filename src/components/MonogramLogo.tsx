interface MonogramLogoProps {
  className?: string;
}

export function MonogramLogo({className = 'h-9 w-9'}: MonogramLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9"
        className="fill-[#0B0B0E] stroke-[#F5C518]"
        strokeWidth="1.75"
      />
      <path
        d="M9.5 27.5L15.1 12.5H17.9L21.5 22.1M11.6 22.6H18.4"
        stroke="#F5C518"
        strokeWidth="2.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 12.5H31M26 12.5V27.5"
        stroke="#F5F5F7"
        strokeWidth="2.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
