/** A fixed number in [0, 1) for each n, so every render draws the same field. */
// integer-only, so every browser and the server get exactly the same numbers
const hash = (n: number) => {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
};

/**
 * A field of small drifting lights. Positions come from a fixed sequence, so the server
 * and the browser draw the same field.
 */
export function Sparks({ count = 28, className = "" }: { count?: number; className?: string }) {
  return (
    <span className={`sparks ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        let k = 0;
        const rand = () => hash(i * 7 + k++);
        const size = Math.round((1.5 + rand() * 3.5) * 10) / 10;
        return (
          <i
            key={i}
            style={{
              left: `${(rand() * 100).toFixed(2)}%`,
              top: `${(rand() * 100).toFixed(2)}%`,
              width: size,
              height: size,
              animationDuration: `${(6 + rand() * 8).toFixed(2)}s, ${(2 + rand() * 3).toFixed(2)}s`,
              animationDelay: `${(-rand() * 10).toFixed(2)}s, ${(-rand() * 4).toFixed(2)}s`,
            }}
          />
        );
      })}
    </span>
  );
}
