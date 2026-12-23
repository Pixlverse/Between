import { shortName } from "@/content/pages";
import { Face } from "@/components/ui/Face";

/** "In the room ·" followed by a small stack of initials and the first names. */
export function InTheRoom({ room, className }: { room: string[]; className?: string }) {
  return (
    <p className={`inroom ${className ?? ""}`}>
      <span className="inroom__faces" aria-hidden="true">
        {room.map((id) => (
          <i key={id}>
            <Face id={id} />
          </i>
        ))}
      </span>
      <span className="inroom__label">In the room · </span>
      <b>{room.map((id) => shortName[id]).join(", ")}</b>
    </p>
  );
}
