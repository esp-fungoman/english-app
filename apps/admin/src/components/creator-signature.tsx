// Same mark as apps/web/src/components/brand-signature.tsx (apps share no UI code).
export const CREATOR_NAME = 'Ms Minh Phước';
export const COPYRIGHT_YEAR = 2026;

/** Stylised from Ms Minh Phước's handwritten signature. */
export function CreatorSignature({ color = '#2c4bb5' }: { color?: string }) {
  return (
    <svg className="creator-signature" viewBox="0 0 360 150" aria-hidden>
      <g
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 98 C28 92 46 78 58 60 C60 56 63 52 62 58 C58 78 51 102 44 127" />
        <path d="M50 84 C62 64 80 32 90 14 C93 9 97 11 95 18 C92 34 86 52 82 69 C87 56 93 49 98 50 C103 51 103 60 103 68 C107 56 112 49 116 50 C121 51 121 60 121 68 C125 56 130 49 135 50 C140 51 140 60 141 66 C144 70 150 68 158 67 L358 73" />
        <path d="M76 110 C160 110 260 111 340 112" />
      </g>
    </svg>
  );
}

/** Signature, her name and copyright, for the admin login. */
export function CreatorCredit() {
  return (
    <div className="creator-credit" lang="en">
      <CreatorSignature />
      <div>
        <strong>{CREATOR_NAME}</strong>
        <span>
          Created by {CREATOR_NAME} · © {COPYRIGHT_YEAR}
        </span>
      </div>
    </div>
  );
}
