import { Odometer } from "@/components/ui/Odometer";
import { Stamp } from "./Stamp";

type Campaign = { sector: string; title: string; text: string; by: string; badge: string };

/** Campaigns and firsts: a big count beside two clippings, each with a spinning stamp. */
export function Firsts({ items, byPrefix, title }: { items: Campaign[]; byPrefix?: string; title?: string }) {
  return (
    <div className="firsts">
      <div className="container firsts__grid">
        <div className="firsts__count">
          <p className="eyebrow eyebrow--accent">Campaigns and firsts</p>
          {title ? (
            <h2 className="firsts__title">{title}</h2>
          ) : (
            <>
              <p className="firsts__big">
                <Odometer value={60} suffix="+" />
              </p>
              <p className="firsts__note">clients across 5 countries, led by Ananthu</p>
            </>
          )}
        </div>
        {items.map((c, i) => (
          <article key={c.title} className="clip">
            <Stamp text={c.badge} index={i} />
            <p className="sr-only">{c.badge}</p>
            <p className="eyebrow eyebrow--accent">{c.sector}</p>
            <h3 className="clip__title">{c.title}</h3>
            <p className="clip__text">
              {c.text} {byPrefix ? <span className="clip__by">{byPrefix}</span> : null}
              <b>{c.by}</b>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
