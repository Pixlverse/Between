import type { RouteIcon as Kind } from "@/content/home";

/** Small desk-object icons for the four routes in. */
export function RouteIcon({ kind }: { kind: Kind }) {
  switch (kind) {
    case "coffee":
      return (
        <svg viewBox="-60 -60 120 120" width="120" height="120" className="route-icon" aria-hidden="true">
          <g transform="scale(1.2)" filter="url(#sh-soft)">
            <circle r="40" fill="#F4F5F7" />
            <circle r="27" fill="#fff" stroke="#E3E6EB" strokeWidth="2" />
            <circle r="22" fill="url(#cof)" />
            <ellipse cx="-6" cy="-6" rx="8" ry="5" fill="#C89A6A" opacity=".6" />
            <rect x="34" y="-7" width="22" height="14" rx="7" fill="#F4F5F7" />
          </g>
        </svg>
      );
    case "notes":
      return (
        <svg viewBox="-70 -60 140 120" width="130" height="110" className="route-icon" aria-hidden="true">
          <g transform="rotate(-8)" filter="url(#sh-soft)">
            <rect x="-44" y="-50" width="88" height="100" rx="4" fill="url(#paper)" />
            <rect x="-44" y="-50" width="10" height="100" fill="#D6DAE0" />
            <rect x="-24" y="-30" width="56" height="6" rx="3" fill="#D6DAE0" />
            <rect x="-24" y="-14" width="50" height="6" rx="3" fill="#D6DAE0" />
            <rect x="-24" y="2" width="44" height="6" rx="3" fill="#D6DAE0" />
            <rect x="-24" y="18" width="38" height="6" rx="3" fill="#D6DAE0" />
            <rect x="-24" y="34" width="32" height="6" rx="3" fill="#D6DAE0" />
            <rect x="-24" y="-42" width="14" height="14" rx="3" fill="#4BA3EC" />
          </g>
          <g transform="rotate(35)" className="route-icon__pen">
            <rect x="-6" y="-62" width="10" height="100" rx="2" fill="#4BA3EC" />
          </g>
        </svg>
      );
    case "laptop":
      return (
        <svg viewBox="-80 -60 160 120" width="140" height="105" className="route-icon" aria-hidden="true">
          <g transform="translate(0 10)" filter="url(#sh2)">
            <rect x="-62" y="-40" width="124" height="80" rx="7" fill="#C9CED6" />
            <rect x="-54" y="-34" width="108" height="50" rx="4" fill="#AEB5C0" />
            <rect className="route-icon__screen" x="-54" y="-34" width="108" height="50" rx="4" fill="#4BA3EC" />
            <rect x="-22" y="22" width="44" height="12" rx="3" fill="#B8BEC8" />
            <rect x="-62" y="-56" width="124" height="14" rx="5" fill="#8A93A3" />
          </g>
        </svg>
      );
    case "calendar": {
      const blue = new Set([2, 5, 9, 12]);
      return (
        <svg viewBox="-60 -60 120 120" width="115" height="115" className="route-icon" aria-hidden="true">
          <g filter="url(#sh-soft)">
            <rect x="-46" y="-44" width="92" height="92" rx="8" fill="#fff" />
            <rect x="-46" y="-44" width="92" height="24" rx="8" fill="#1B2130" />
            {Array.from({ length: 16 }, (_, i) => (
              <rect
                key={i}
                className={blue.has(i) ? "route-icon__day is-on" : "route-icon__day"}
                style={{ ["--i" as string]: i }}
                x={-36 + (i % 4) * 20}
                y={-12 + Math.floor(i / 4) * 18}
                width="12"
                height="12"
                rx="2"
                fill={blue.has(i) ? "#4BA3EC" : "#E3E6EB"}
              />
            ))}
          </g>
        </svg>
      );
    }
  }
}
