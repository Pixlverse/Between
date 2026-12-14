"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buildPage, serviceRooms } from "@/content/pages";
import { site, whatsappLink } from "@/lib/site";
import { Chips, compose, Field, Group } from "./FormBits";
import { ROOM_EVENT } from "./RoomBuilder";

const EASE = [0.22, 1, 0.36, 1] as const;
const t = buildPage.talk;
const services = serviceRooms.map((s) => s.label);
const defaults = buildPage.room.defaults.map((i) => services[i]);

/**
 * Step 3: the full enquiry. "What do you need?" starts with whatever was ticked in the room above
 * and follows it, until you pick here yourself.
 */
export function EnquiryForm() {
  const ref = useRef<HTMLFormElement>(null);
  const touched = useRef(false);
  const [needs, setNeeds] = useState<string[]>(defaults);
  const [soon, setSoon] = useState<string[]>([]);
  const [heard, setHeard] = useState<string[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    const on = (e: Event) => {
      if (!touched.current) setNeeds((e as CustomEvent<string[]>).detail);
    };
    window.addEventListener(ROOM_EVENT, on);
    return () => window.removeEventListener(ROOM_EVENT, on);
  }, []);

  const text = (title: string) => {
    const lines = compose(ref.current!, title, [
      ["What do you need?", needs],
      ["How soon?", soon],
      ["How did you hear of us?", heard],
    ]);
    const typed = ref.current!.querySelectorAll<HTMLInputElement>("[data-label]");
    return Array.from(typed).some((el) => el.value.trim()) ? lines.join("\n") : null;
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = text("Enquiry from betweenglobal.com");
    if (!body) return setError(true);
    setError(false);
    window.location.assign(`mailto:${site.email}?subject=${encodeURIComponent("New enquiry")}&body=${encodeURIComponent(body)}`);
  };

  const wa = () => {
    const body = text("Hi between global, an enquiry:");
    if (!body) return setError(true);
    setError(false);
    window.open(whatsappLink(body), "_blank", "noopener");
  };

  return (
    <motion.form
      ref={ref}
      className="lform lform--dark"
      onSubmit={send}
      noValidate
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: EASE }}
    >
      <div className="lform__grid">
        <Field n={1} label="Your name" name="name" placeholder="Name" autoComplete="name" />
        <Field n={2} label="Your business" name="business" placeholder="Business name and what you do" autoComplete="organization" />
        <Field n={3} label="Phone or WhatsApp" name="phone" placeholder="+91" type="tel" autoComplete="tel" />
        <Field n={4} label="Email" name="email" placeholder="you@business.com" type="email" autoComplete="email" />
        <Group n={5} label="What do you need?" wide>
          <Chips
            label="What do you need?"
            options={services}
            value={needs}
            multi
            onChange={(v) => {
              touched.current = true;
              setNeeds(v);
            }}
          />
        </Group>
        <Field n={6} label="What's missing?" name="gap" placeholder="The gap, in your own words" multiline />
        <Group n={7} label="How soon?">
          <Chips label="How soon?" options={t.timing} value={soon} onChange={setSoon} />
        </Group>
        <Group n={8} label="How did you hear of us?">
          <Chips label="How did you hear of us?" options={t.heard} value={heard} onChange={setHeard} />
        </Group>
      </div>

      {error ? <p className="contact-form__error">Tell us a little first, then send.</p> : null}

      <div className="lform__actions">
        <button type="submit" className="btn btn--primary">
          <span className="btn__label">Send</span>
        </button>
        <button type="button" className="lform__wa" onClick={wa}>
          <WhatsAppIcon size={16} /> Or send it on WhatsApp
        </button>
      </div>
    </motion.form>
  );
}
