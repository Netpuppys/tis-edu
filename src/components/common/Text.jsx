"use client";


const variantConfig = {
  // ==================== REGULAR ====================
  R10_14: {
    size: "10",
    lineHeight: "14",
    weight: "normal",
    color: "muted",
  },
  R12_16: {
    size: "12",
    lineHeight: "16",
    weight: "normal",
    color: "muted",
  },
  R14_20: {
    size: "14",
    lineHeight: "20",
    weight: "normal",
    color: "white1",
  },
  R16_24: {
    size: "16",
    lineHeight: "24",
    weight: "normal",
    color: "white1",
  },
  R20_28: {
    size: "20",
    lineHeight: "28",
    weight: "normal",
    color: "black1",
  },
  R28_34: {
    size: "28",
    lineHeight: "34",
    weight: "normal",
    color: "black1",
  },
  R32_40: {
    size: "32",
    lineHeight: "40",
    weight: "normal",
    color: "black1",
  },
  R44_52: {
    size: "44",
    lineHeight: "52",
    weight: "normal",
    color: "black1",
  },
  R56_64: {
    size: "56",
    lineHeight: "64",
    weight: "normal",
    color: "black1",
  },

  // ==================== MEDIUM ====================
  M12_16: {
    size: "12",
    lineHeight: "16",
    weight: "medium",
    color: "black1",
  },
  M14_20: {
    size: "14",
    lineHeight: "20",
    weight: "medium",
    color: "black1",
  },
  M16_24: {
    size: "16",
    lineHeight: "24",
    weight: "medium",
    color: "black1",
  },
  M18_28: {
    size: "18",
    lineHeight: "20",
    weight: "medium",
    color: "black1",
  },
  M20_28: {
    size: "20",
    lineHeight: "28",
    weight: "medium",
    color: "black1",
  },

  // ==================== SEMIBOLD ====================
  S12_16: {
    size: "12",
    lineHeight: "16",
    weight: "semibold",
    color: "black1",
  },
  S14_20: {
    size: "14",
    lineHeight: "20",
    weight: "semibold",
    color: "black1",
  },
  S16_24: {
    size: "16",
    lineHeight: "24",
    weight: "semibold",
    color: "black1",
  },
  S20_28: {
    size: "20",
    lineHeight: "28",
    weight: "semibold",
    color: "black1",
  },
  S28_36: {
    size: "28",
    lineHeight: "36",
    weight: "semibold",
    color: "primary",
  },

  // ==================== BOLD ====================
  B10_14: {
    size: "10",
    lineHeight: "14",
    weight: "bold",
    color: "muted",
  },
  B12_16: {
    size: "12",
    lineHeight: "16",
    weight: "bold",
    color: "muted",
    letterSpacing: "1",
  },
  B14_20: {
    size: "14",
    lineHeight: "20",
    weight: "bold",
    color: "black1",
  },
  B16_24: {
    size: "16",
    lineHeight: "24",
    weight: "bold",
    color: "black1",
  },
  B20_28: {
    size: "20",
    lineHeight: "20",
    weight: "bold",
    color: "black1",
  },
  B24_28: {
    size: "24",
    lineHeight: "28",
    weight: "bold",
    color: "black1",
  },
  B28_36: {
    size: "28",
    lineHeight: "36",
    weight: "bold",
    color: "black1",
  },
  B32_40: {
    size: "32",
    lineHeight: "40",
    weight: "bold",
    color: "black1",
  },
  B38_40: {
    size: "38",
    lineHeight: "40",
    weight: "bold",
    color: "white",
  },
  B44_52: {
    size: "44",
    lineHeight: "40",
    weight: "bold",
    color: "black1",
  },
  B56_64: {
    size: "56",
    lineHeight: "64",
    weight: "bold",
    color: "black1",
  },
  B63_67: {
    size: "63",
    lineHeight: "67",
    weight: "bold",
    color: "white",
  },
  B79_83: {
    size: "79",
    lineHeight: "83",
    weight: "bold",
    color: "white",
  },

  // ==================== ITALIC ====================
  I20_28: {
    size: "20",
    lineHeight: "28",
    weight: "normal",
    color: "black1",
    italic: true,
  },
};

// ==================== TAILWIND MAPPINGS ====================
const weightConfig = {
  light: "font-light",
  normal: "font-normal",
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
};

// Colours from globals.css, plus Tailwind's own white and black
const colorConfig = {
  primary: "text-primary",
  secondary: "text-secondary",
  "dark-red": "text-dark-red",
  "orange-deep": "text-orange-deep",
  gold: "text-gold",
  teal: "text-teal",
  paper: "text-paper",
  cream: "text-cream",
  ink: "text-ink",
  muted: "text-muted",
  white1: "text-white1",
  black1: "text-black1",
  white: "text-white",
  black: "text-black",
};

const letterSpacingConfig = {
  0: "tracking-[0px]",
  1: "tracking-[1px]",
};

// ==================== RESPONSIVE SCALING ====================
// Only sizes > 26px will scale down on mobile
const LARGE_SIZE_THRESHOLD = 26;

/**
 * @typedef {"R10_14"|"R12_16"|"R14_20"|"R16_24"|"R20_28"|"R28_34"|"R32_40"|"R44_52"|"R56_64"|"M12_16"|"M14_20"|"M16_24"|"M20_28"|"S12_16"|"S14_20"|"S16_24"|"S20_28"|"S28_36"|"B10_14"|"B12_16"|"B14_20"|"B16_24"|"B20_28"|"B24_28"|"B32_40"|"B38_40"|"B44_52"|"B56_64"|"B63_67"|"B79_83"|"I20_28"} Variant
 */

/**
 * @typedef TypographyProps
 * @property {React.ReactNode} children
 * @property {React.ReactNode} txt
 * @property {Variant} variant
 *
 * @property {string | number} size
 * @property {string | number} lineHeight  desktop line height
 * @property {string | number} mobileLineHeight  optional; falls back to the default when omitted
 *
 * @property {"light" | "normal" | "regular" | "medium" | "semibold" | "bold" | "extrabold"} weight
 * @property {"primary" | "secondary" | "dark-red" | "orange-deep" | "gold" | "teal" | "paper" | "cream" | "ink" | "muted" | "white1" | "black1" | "white" | "black"} color
 * @property {"0" | "1"} letterSpacing
 *
 * @property {React.ElementType} as
 * @property {string} className
 */

/**
 * @param {TypographyProps & React.HTMLAttributes<HTMLElement>} props
 */
export const Text = ({
  txt,
  children,
  variant,
  size,
  lineHeight,
  mobileLineHeight,
  weight,
  color,
  letterSpacing = "0",
  as: Tag = "p",
  className = "",
  ...props
}) => {
  // "bare" renders the tag untouched so page CSS controls the typography.
  if (variant === "bare") {
    return (
      <Tag {...props} className={className || undefined}>
        {children || txt}
      </Tag>
    );
  }

  const variantStyles = variant ? variantConfig[variant] : null;

  // Resolve values from variant or direct props
  const resolvedSize = variantStyles?.size || size || 16;
  const resolvedLineHeight = variantStyles?.lineHeight || lineHeight || 24;
  // Optional: only set when a variant (or the prop) provides it.
  const resolvedMobileLineHeight =
    mobileLineHeight ?? variantStyles?.mobileLineHeight;
  const resolvedWeight = weight || variantStyles?.weight || "normal";
  const resolvedColor = color || variantStyles?.color || "muted";
  const resolvedLetterSpacing =
    variantStyles?.letterSpacing || letterSpacing || "0";
  const isItalic = variantStyles?.italic || false;

  // Only apply scaling if size > 26px
  const isLarge = Number(resolvedSize) > LARGE_SIZE_THRESHOLD;
  const isHeading = typeof Tag === "string" && /^h[1-6]$/i.test(Tag);

  return (
    <Tag
      {...props}
      style={{
        // CSS custom properties – overridden on mobile via !important
        "--text-size": `${resolvedSize}px`,
        "--line-height": `${resolvedLineHeight}px`,
        ...(resolvedMobileLineHeight
          ? { "--line-height-mobile": `${resolvedMobileLineHeight}px` }
          : {}),
        fontSize: "var(--text-size)",
        lineHeight: "var(--line-height)",
      }}
      className={[
        weightConfig[resolvedWeight],
        colorConfig[resolvedColor],
        isItalic ? "italic" : "",
        letterSpacingConfig[resolvedLetterSpacing],
        isHeading ? "heading-wrap" : "",
        isLarge ? "responsive-text" : "",
        resolvedMobileLineHeight ? "has-mobile-lh" : "",
        "break-words", // <-- Forces wrapping on overflow (auto wrap to next line)
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children || txt}
    </Tag>
  );
};
