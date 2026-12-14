import type { RouteIcon as Kind } from "@/content/home";

/**
 * One animated line mark per way in, drawn in the logo's language: squares, dots and lines.
 * Strokes use currentColor, so they work on the light and dark panels alike.
 * They only move while their panel is open (see .rmark in sections.css).
 */
export function RouteIcon({ kind }: { kind: Kind }) {
  switch (kind) {
    case "coffee":
      // a coffee chat: you and one of us, drifting together, steam rising between
      return (
        <svg viewBox="0 0 120 80" className="rmark rmark--coffee" aria-hidden="true">
          <path d="M54 30 q-4 -7 0 -14 q4 -7 0 -14" className="rmark__steam" />
          <path d="M66 30 q-4 -7 0 -14 q4 -7 0 -14" className="rmark__steam rmark__steam--2" />
          <line x1="22" y1="58" x2="98" y2="58" className="rmark__base" />
          <rect x="22" y="38" width="20" height="20" rx="4.5" className="rmark__sq rmark__sq--you" />
          <rect x="78" y="38" width="20" height="20" rx="4.5" className="rmark__sq rmark__sq--us" />
        </svg>
      );
    case "notes":
      // consulting: one question at the centre, the conversation circling it
      return (
        <svg viewBox="0 0 120 80" className="rmark rmark--consult" aria-hidden="true">
          <circle cx="60" cy="40" r="28" className="rmark__ring" />
          <rect x="50" y="30" width="20" height="20" rx="4.5" className="rmark__sq rmark__sq--accent" />
          <g className="rmark__orbit">
            <circle cx="60" cy="12" r="4" className="rmark__dot" />
            <circle cx="84" cy="54" r="3" className="rmark__dot rmark__dot--soft" />
            <circle cx="36" cy="54" r="3" className="rmark__dot rmark__dot--soft" />
          </g>
        </svg>
      );
    case "laptop":
      // a service: start to finish, end to end
      return (
        <svg viewBox="0 0 120 80" className="rmark rmark--service" aria-hidden="true">
          <rect x="10" y="30" width="20" height="20" rx="4.5" className="rmark__sq" />
          <path d="M30 40 C 52 40, 52 18, 70 18 S 88 40, 90 40" className="rmark__track" />
          <path d="M30 40 C 52 40, 52 18, 70 18 S 88 40, 90 40" className="rmark__draw" pathLength={100} />
          <circle r="4" className="rmark__dot rmark__runner">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M30 40 C 52 40, 52 18, 70 18 S 88 40, 90 40" />
          </circle>
          <rect x="90" y="30" width="20" height="20" rx="4.5" className="rmark__sq rmark__sq--accent rmark__finish" />
        </svg>
      );
    case "calendar":
      // ongoing support: a loop of twelve months, and a square that keeps going around it
      return (
        <svg viewBox="0 0 120 80" className="rmark rmark--ongoing" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="60"
              y1="10"
              x2="60"
              y2={i % 3 === 0 ? 17 : 14}
              transform={`rotate(${i * 30} 60 40)`}
              className="rmark__tick"
            />
          ))}
          <circle cx="60" cy="40" r="22" className="rmark__ring" />
          <g className="rmark__loop">
            <rect x="54" y="12" width="12" height="12" rx="3" className="rmark__sq rmark__sq--accent" />
          </g>
          <circle cx="60" cy="40" r="3.5" className="rmark__dot" />
        </svg>
      );
  }
}
