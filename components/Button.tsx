import Link from "next/link";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  type?: "button" | "submit";
  className?: string;
  onClick?: () => void;
  external?: boolean;
  showArrow?: boolean;
  disabled?: boolean;
};

const sizeClasses = {
  md: "gap-2.5 rounded-sm px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] sm:text-xs",
  sm: "gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.16em] sm:text-xs",
} as const;

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  type = "button",
  className = "",
  onClick,
  external,
  showArrow = true,
  disabled = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center transition-[transform,background,border-color,box-shadow,color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal whitespace-normal sm:whitespace-nowrap disabled:pointer-events-none disabled:opacity-60";
  const styles =
    variant === "primary" ? "btn-luxury-primary" : "btn-luxury-ghost";

  const classes = `${base} ${sizeClasses[size]} ${styles} ${className}`;
  const content = (
    <>
      {children}
      {showArrow && (
        <span aria-hidden className="text-[0.85em] opacity-80">
          →
        </span>
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
