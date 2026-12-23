import Image from "next/image";
import { team } from "@/content/home";

const byId = new Map(team.map((m) => [m.initials, m]));

/**
 * A person's face for the small round (or square) avatars, zoomed in on the face; their
 * initials until a photo is added. Place it inside a positioned avatar: it fills it.
 */
export function Face({ id, size = 64 }: { id: string; size?: number }) {
  const m = byId.get(id);
  if (!m?.photo) return <>{id}</>;
  const { x, y, zoom } = m.face ?? { x: 0.5, y: 0.4, zoom: 1.4 };
  const at = `${x * 100}% ${y * 100}%`;
  return (
    <span className="face">
      <Image
        src={m.photo}
        alt=""
        width={size}
        height={size}
        sizes={`${size * 2}px`}
        style={{ objectPosition: at, transformOrigin: at, transform: `scale(${zoom})` }}
      />
    </span>
  );
}
