import { Odometer } from "@/components/ui/Odometer";
import { pillars, stats } from "@/content/home";
import { Compare } from "./Compare";
import { PillarRow } from "./PillarRow";
import { SectionHead } from "./SectionHead";

export function Collective() {
  return (
    <section className="section section--light section--tight-top collective" id="collective">
      <div className="container">
        <SectionHead
          eyebrow="The collective"
          title={"Not an agency.\nA collective of founders."}
          note={
            <>
              What sets us apart is not the list of services. It is how we are built: independent specialists who form one
              team around your business, work with you directly, and answer for the&nbsp;result.
            </>
          }
        />
        <ol className="pillars">
          {pillars.map((p, i) => (
            <PillarRow key={p.title} index={i} title={p.title} text={p.text} />
          ))}
        </ol>
      </div>

      <div className="tally">
        <div className="container tally__row">
          {stats.map((s, i) => (
            <div key={s.label} className={`tally__item${s.accent ? " is-zero" : ""}`}>
              <p className="tally__value">
                <Odometer value={s.value} suffix={s.suffix} delay={i * 0.12} />
              </p>
              <p className="tally__label">
                <span>{s.label}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <Compare />
      </div>
    </section>
  );
}
