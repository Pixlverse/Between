/**
 * One small animated mark per service. Pure SVG + CSS keyframes (see .mf-* in sections.css),
 * so they cost nothing until they are on screen.
 */
export type MotifKind = "marketing" | "social" | "website" | "search" | "content" | "design";

export const motifOrder: MotifKind[] = ["marketing", "social", "website", "search", "content", "design"];

export function Motif({ kind }: { kind: MotifKind }) {
  switch (kind) {
    case "marketing":
      // three channels rising together as one plan
      return (
        <svg viewBox="0 0 160 110" className="mf mf-marketing" aria-hidden="true">
          <line x1="20" y1="92" x2="140" y2="92" className="mf-base" />
          <rect x="34" y="30" width="22" height="62" rx="5" className="mf-bar" />
          <rect x="69" y="30" width="22" height="62" rx="5" className="mf-bar" />
          <rect x="104" y="30" width="22" height="62" rx="5" className="mf-bar mf-accent" />
          <polyline points="45,62 80,46 115,22" className="mf-trend" />
        </svg>
      );
    case "social":
      // a post that collects reactions
      return (
        <svg viewBox="0 0 160 110" className="mf mf-social" aria-hidden="true">
          <rect x="42" y="12" width="76" height="86" rx="10" className="mf-card" />
          <rect x="50" y="20" width="60" height="44" rx="6" className="mf-img" />
          <rect x="50" y="72" width="36" height="6" rx="3" className="mf-line" />
          <rect x="50" y="83" width="24" height="6" rx="3" className="mf-line" />
          <path d="M100 86 c-4-5-11-1-7 4l7 6 7-6c4-5-3-9-7-4z" className="mf-heart" />
          <circle cx="128" cy="30" r="5" className="mf-pop mf-pop-1" />
          <circle cx="136" cy="52" r="3.5" className="mf-pop mf-pop-2" />
          <circle cx="124" cy="70" r="4" className="mf-pop mf-pop-3" />
        </svg>
      );
    case "website":
      // a page, a click, and the phone rings
      return (
        <svg viewBox="0 0 160 110" className="mf mf-website" aria-hidden="true">
          <rect x="18" y="14" width="124" height="82" rx="9" className="mf-card" />
          <circle cx="29" cy="24" r="2.6" className="mf-line" />
          <circle cx="37" cy="24" r="2.6" className="mf-line" />
          <rect x="30" y="40" width="62" height="8" rx="4" className="mf-line" />
          <rect x="30" y="54" width="44" height="6" rx="3" className="mf-line" />
          <rect x="30" y="70" width="42" height="14" rx="7" className="mf-btn" />
          <path d="M96 64 l0 22 6-6 5 10 4-2-5-10 8 0z" className="mf-cursor" />
          <g className="mf-ring">
            <circle cx="122" cy="40" r="9" className="mf-btn" />
            <circle cx="122" cy="40" r="14" className="mf-wave" />
          </g>
        </svg>
      );
    case "search":
      // a search bar, and you rise to the top
      return (
        <svg viewBox="0 0 160 110" className="mf mf-search" aria-hidden="true">
          <rect x="16" y="12" width="128" height="20" rx="10" className="mf-card" />
          <rect x="28" y="19" width="0" height="6" rx="3" className="mf-type" />
          <rect x="16" y="42" width="128" height="16" rx="6" className="mf-row mf-row-a" />
          <rect x="16" y="62" width="128" height="16" rx="6" className="mf-row mf-row-b" />
          <rect x="16" y="82" width="128" height="16" rx="6" className="mf-row mf-row-you" />
        </svg>
      );
    case "content":
      // Malayalam and English, one voice
      return (
        <svg viewBox="0 0 160 110" className="mf mf-content" aria-hidden="true">
          <text x="80" y="76" textAnchor="middle" className="mf-glyph mf-glyph-ml">
            അ
          </text>
          <text x="80" y="76" textAnchor="middle" className="mf-glyph mf-glyph-en">
            A
          </text>
          <rect x="50" y="88" width="60" height="4" rx="2" className="mf-caret" />
        </svg>
      );
    case "design":
      // one shape, always becoming the next
      return (
        <svg viewBox="0 0 160 110" className="mf mf-design" aria-hidden="true">
          <rect x="55" y="30" width="50" height="50" className="mf-morph" />
          <circle cx="112" cy="26" r="6" className="mf-orbit" />
        </svg>
      );
  }
}
