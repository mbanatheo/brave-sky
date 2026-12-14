import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  variant?: "dark" | "light";
}

/**
 * Renders the BRAVE SKY compass emblem and wordmark.
 */
export function BrandLogo({ href = "/", variant = "dark" }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#153628]";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbe86b] rounded-md"
    >
      <span
        aria-hidden="true"
        className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#153628] ring-1 ring-[#cbe86b]/40 overflow-hidden"
      >
        <svg viewBox="0 0 36 36" className="h-9 w-9">
          <circle cx="18" cy="18" r="18" fill="#153628" />
          <path d="M0 18 A18 18 0 0 1 18 0 L18 18 Z" fill="#2c6b5a" />
          <path d="M18 18 L36 18 A18 18 0 0 1 18 36 Z" fill="#204f3d" />
          <polygon points="18,6 21,18 18,30 15,18" fill="#f5f7f2" />
          <polygon points="18,6 21,18 15,18" fill="#cbe86b" />
          <circle cx="18" cy="18" r="2.2" fill="#153628" />
        </svg>
      </span>
      <span
        className={`flex flex-col leading-[0.95] text-[15px] font-semibold tracking-tight lowercase ${textColor}`}
      >
        <span>brave</span>
        <span>sky</span>
      </span>
    </Link>
  );
}
