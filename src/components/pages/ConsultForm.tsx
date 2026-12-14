"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buildPage } from "@/content/pages";
import { site, whatsappLink } from "@/lib/site";
import { Chips, compose, Field, Group } from "./FormBits";

const EASE = [0.22, 1, 0.36, 1] as const;
const styles = buildPage.consult.styles;

/**
 * Route B: a consulting request. The ring at the top fills as the form does. Files can't travel
 * in an email link, so their names are listed and the email asks for them to be attached.
 */
export function ConsultForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [style, setStyle] = useState<string[]>([styles[0]]);
  const [files, setFiles] = useState<string[]>([]);
  const [written, setWritten] = useState(0);
  const [error, setError] = useState(false);
  const total = 7;

  const text = (title: string) => {
    const lines = compose(ref.current!, title, [["How would you like it?", style]]);
    if (files.length) lines.push(`Files: ${files.join(", ")} (I will share these by email)`);
    return lines.length > 2 ? lines.join("\n") : null;
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text("Consulting request from betweenglobal.com");
    if (!t) return setError(true);
    setError(false);
    window.location.assign(`mailto:${site.email}?subject=${encodeURIComponent("Consulting request")}&body=${encodeURIComponent(t)}`);
  };

  const wa = () => {
    const t = text("Hi between global, a consulting request:");
    if (!t) return setError(true);
    setError(false);
    window.open(whatsappLink(t), "_blank", "noopener");
  };

  const count = () => {
    const f = ref.current;
    if (!f) return;
    let n = 0;
    f.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[data-label], textarea[data-label]").forEach((el) => {
      if (el.value.trim()) n++;
    });
    setWritten(n);
  };

  const filled = written + (files.length ? 1 : 0);
  const pct = Math.min(1, filled / total);

  return (
    <motion.form
      ref={ref}
      className="lform"
      onSubmit={send}
      onInput={count}
      noValidate
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: EASE }}
    >
      <div className="lform__meter" aria-hidden="true">
        <svg viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="19" className="lform__track" />
          <motion.circle cx="22" cy="22" r="19" className="lform__fill" animate={{ pathLength: pct }} transition={{ duration: 0.6, ease: EASE }} />
        </svg>
        <span>
          {filled}/{total}
        </span>
      </div>

      <div className="lform__grid">
        <Field n={1} label="Your name" name="name" placeholder="Name" autoComplete="name" />
        <Field n={2} label="Contact number" name="phone" placeholder="+91" type="tel" autoComplete="tel" />
        <Field n={3} label="Email" name="email" placeholder="you@business.com" type="email" autoComplete="email" />
        <Field n={4} label="Industry" name="industry" placeholder="Healthcare, retail, travel, education…" />

        <Group n={5} label="Upload anything · optional" wide>
          <label className={`drop${files.length ? " has-files" : ""}`}>
            <input
              type="file"
              multiple
              onChange={(e) => {
                const names = Array.from(e.currentTarget.files ?? []).map((f) => f.name);
                setFiles(names);
              }}
            />
            <span className="drop__plus" aria-hidden="true">
              +
            </span>
            <span className="drop__text">{files.length ? files.join(", ") : "A deck, a brochure, a screenshot, anything that helps"}</span>
          </label>
        </Group>

        <Field n={6} label="Links" optional name="links" placeholder="Your website, social pages, anything we should see" />
        <Field n={7} label="Your needs and questions" name="needs" placeholder="What is on your mind? Ask anything." multiline />

        <Group n={8} label="How would you like it?" wide>
          <Chips label="How would you like it?" options={styles} value={style} onChange={setStyle} />
        </Group>
      </div>

      {error ? <p className="contact-form__error">Tell us a little first, then send.</p> : null}

      <div className="lform__actions">
        <button type="submit" className="btn btn--dark">
          <span className="btn__label">Send</span>
        </button>
        <button type="button" className="lform__wa" onClick={wa}>
          <WhatsAppIcon size={16} /> Or ask on WhatsApp
        </button>
      </div>
    </motion.form>
  );
}
