import { motion } from "framer-motion";

const FULL_LOGO_URL = "/manus-storage/LOGOWEBMIND_3196f534.png";
const MARK_URL = "/manus-storage/webmind-mark_22ec44da.png";

interface WebMindLogoProps {
  variant?: "mark" | "full" | "horizontal";
  size?: number;
  className?: string;
  animated?: boolean;
  showWordmark?: boolean;
}

/**
 * WebMindLogo — the official brand mark.
 * Variants:
 *   - "mark"        → just the interlocked ribbon symbol (square)
 *   - "full"        → full vertical logo with WEBMIND wordmark beneath
 *   - "horizontal"  → mark + wordmark side-by-side (for navbars)
 */
export function WebMindLogo({
  variant = "mark",
  size = 40,
  className = "",
  animated = false,
  showWordmark = true,
}: WebMindLogoProps) {
  if (variant === "full") {
    return (
      <div className={`inline-flex flex-col items-center logo-aura ${className}`}>
        <motion.img
          src={FULL_LOGO_URL}
          alt="WebMind"
          width={size}
          height={size}
          style={{ width: size, height: "auto" }}
          initial={animated ? { opacity: 0, scale: 0.92 } : false}
          animate={animated ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="select-none drop-shadow-[0_8px_40px_rgba(201,163,91,0.25)]"
          draggable={false}
        />
      </div>
    );
  }

  if (variant === "horizontal") {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <motion.img
          src={MARK_URL}
          alt="WebMind"
          width={size}
          height={size}
          style={{ width: size, height: size }}
          initial={animated ? { opacity: 0, rotate: -12 } : false}
          animate={animated ? { opacity: 1, rotate: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="select-none object-contain drop-shadow-[0_4px_20px_rgba(201,163,91,0.3)]"
          draggable={false}
        />
        {showWordmark && (
          <span
            className="font-display text-xl tracking-tight gradient-text-metallic"
            style={{ fontWeight: 600 }}
          >
            WebMind
          </span>
        )}
      </div>
    );
  }

  // Default: mark only
  return (
    <motion.img
      src={MARK_URL}
      alt="WebMind"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      initial={animated ? { opacity: 0, scale: 0.9, rotate: -8 } : false}
      animate={animated ? { opacity: 1, scale: 1, rotate: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`select-none object-contain drop-shadow-[0_4px_24px_rgba(201,163,91,0.35)] ${className}`}
      draggable={false}
    />
  );
}
