export const CREATOR_NAME = 'Ms Minh Phước';
export const COPYRIGHT_YEAR = 2026;

const INK = '#2c4bb5';

/**
 * Stylised from Ms Minh Phước's handwritten signature: even strokes, so it
 * reads as hers without being a copy of the signature she signs papers with.
 */
export function Signature({
  color = INK,
  strokeWidth = 5,
  secondLine = true,
  animate = false,
  decorative = false,
  className = '',
}: {
  color?: string;
  strokeWidth?: number;
  secondLine?: boolean;
  /** Draws the strokes in, as if she signs it now (skipped for reduced motion). */
  animate?: boolean;
  /** Hide from screen readers when the name is written next to it. */
  decorative?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`brand-signature${animate ? ' brand-signature--draw' : ''} ${className}`}
      viewBox="0 0 360 150"
      {...(decorative
        ? { 'aria-hidden': true }
        : { role: 'img', 'aria-label': `Chữ ký của ${CREATOR_NAME}` })}
    >
      <g
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 98 C28 92 46 78 58 60 C60 56 63 52 62 58 C58 78 51 102 44 127" />
        <path d="M50 84 C62 64 80 32 90 14 C93 9 97 11 95 18 C92 34 86 52 82 69 C87 56 93 49 98 50 C103 51 103 60 103 68 C107 56 112 49 116 50 C121 51 121 60 121 68 C125 56 130 49 135 50 C140 51 140 60 141 66 C144 70 150 68 158 67 L358 73" />
        {secondLine ? <path d="M76 110 C160 110 260 111 340 112" /> : null}
      </g>
    </svg>
  );
}

/** Option B: the signature in a green tile, for small places. */
export function SignatureBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`brand-badge ${className}`} aria-hidden>
      <Signature color="#ffffff" strokeWidth={11} secondLine={false} decorative />
    </span>
  );
}

/** Option C: signature with her name, for entry screens. */
export function BrandLockup({ className = '' }: { className?: string }) {
  return (
    <div className={`brand-lockup ${className}`}>
      <Signature decorative />
      <p className="brand-lockup-name">{CREATOR_NAME}</p>
      <p className="brand-lockup-tag" lang="en">
        English
      </p>
    </div>
  );
}

/** Small footer line: badge + creator and copyright. */
export function BrandCredit({ className = '' }: { className?: string }) {
  return (
    <p className={`brand-credit ${className}`} lang="en">
      <SignatureBadge />
      <span>
        Created by {CREATOR_NAME} · © {COPYRIGHT_YEAR}
      </span>
    </p>
  );
}
