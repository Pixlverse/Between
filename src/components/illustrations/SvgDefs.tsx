/** Gradients and shadows shared by every illustration on the page. Rendered once, invisibly. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="sh" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="10" dy="16" stdDeviation="12" floodColor="#05080F" floodOpacity=".5" />
        </filter>
        <filter id="sh2" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="5" dy="8" stdDeviation="6" floodColor="#05080F" floodOpacity=".45" />
        </filter>
        <filter id="sh-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="4" dy="8" stdDeviation="7" floodColor="#1B2130" floodOpacity=".22" />
        </filter>
        <radialGradient id="cof" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#7A4A2A" />
          <stop offset=".7" stopColor="#4A2A16" />
          <stop offset="1" stopColor="#2A170C" />
        </radialGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E9EBEF" />
        </linearGradient>
      </defs>
    </svg>
  );
}
