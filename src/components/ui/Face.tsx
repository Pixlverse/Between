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
  // Every photo is cropped the same way (scripts/crop-team.mjs), so one zoom point fits all.
  const at = m.plate ? "50% 50%" : "50% 47%";
  const zoom = m.plate ? 1 : 1.45;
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
