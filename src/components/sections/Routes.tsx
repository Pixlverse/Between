import { Reveal, SplitHeading } from "@/components/motion/Reveal";
import { RoutePanels } from "./RoutePanels";

export function Routes() {
  return (
    <section className="section section--mist" id="build-your-room">
      <div className="container">
        <div className="routes-x__head">
          <Reveal as="p" className="eyebrow" y={16}>
            Build your room
          </Reveal>
          <SplitHeading text={"What do you need?"} className="h-display h-display--76" />
          <Reveal as="p" className="lead lead--muted" delay={0.15}>
            Tell us, and we&apos;ll show you who&apos;s in your room, and how to&nbsp;start.
          </Reveal>
        </div>
        <RoutePanels />
      </div>
    </section>
  );
}
