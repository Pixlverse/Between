"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { contactFields } from "@/content/home";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";

const EASE = [0.22, 1, 0.36, 1] as const;
const LAST = contactFields.length - 1;

/**
 * One question at a time, like a conversation. Enter moves on; the squares show how far along
 * you are and jump back to any answer. "Send" opens an email; WhatsApp sends the same text.
 */
export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [filled, setFilled] = useState<boolean[]>(() => contactFields.map(() => false));
  const [error, setError] = useState(false);

  const compose = (title: string) => {
    const data = new FormData(formRef.current!);
    const lines = [title];
    for (const f of contactFields) {
      const v = String(data.get(f.name) ?? "").trim();
      if (v) lines.push(`${f.label} ${v}`);
    }
    return lines.length > 1 ? lines.join("\n") : null;
  };

  const goTo = (i: number) => {
    const next = Math.max(0, Math.min(LAST, i));
    setDir(next >= step ? 1 : -1);
    setStep(next);
    window.setTimeout(() => {
      formRef.current?.querySelector<HTMLElement>(`[name="${contactFields[next].name}"]`)?.focus({ preventScroll: true });
    }, 380);
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < LAST) return goTo(step + 1);
    const text = compose("Enquiry from betweenglobal.com");
    if (!text) return setError(true);
    setError(false);
    window.location.assign(`mailto:${site.email}?subject=${encodeURIComponent("New enquiry")}&body=${encodeURIComponent(text)}`);
  };

  const sendWhatsApp = () => {
    const text = compose("Hi between global, an enquiry:");
    if (!text) return setError(true);
    setError(false);
    window.open(whatsappLink(text), "_blank", "noopener");
  };

  return (
    <motion.form
      ref={formRef}
      className="cform"
      onSubmit={sendEmail}
      noValidate
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE }}
      onChange={(e) => {
        const t = e.target as unknown as HTMLInputElement;
        const i = contactFields.findIndex((f) => f.name === t.name);
        if (i >= 0) setFilled((cur) => cur.map((v, k) => (k === i ? t.value.trim() !== "" : v)));
      }}
    >
      <div className="cform__progress">
        {contactFields.map((f, i) => (
          <button
            key={f.name}
            type="button"
            aria-label={`Question ${i + 1}: ${f.label}`}
            className={`cform__sq${i === step ? " is-now" : ""}${filled[i] ? " is-done" : ""}`}
            onClick={() => goTo(i)}
          />
        ))}
        <span className="cform__count">
          {step + 1} / {contactFields.length}
        </span>
      </div>

      <div className="cform__stage">
        {contactFields.map((f, i) => (
          <label key={f.name} className={`cfield${i === step ? " is-now" : ""}`} aria-hidden={i !== step}>
            <motion.span
              className="cfield__label"
              initial={false}
              animate={i === step ? { opacity: 1, y: 0 } : { opacity: 0, y: (i < step ? -1 : 1) * 30 * dir }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {f.label}
            </motion.span>
            {f.multiline ? (
              <textarea
                name={f.name}
                placeholder={f.placeholder}
                rows={2}
                className="cfield__input"
                tabIndex={i === step ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    formRef.current?.requestSubmit();
                  }
                }}
              />
            ) : (
              <input name={f.name} placeholder={f.placeholder} className="cfield__input" tabIndex={i === step ? 0 : -1} />
            )}
          </label>
        ))}
      </div>

      {error ? <p className="contact-form__error">Tell us a little first, then send.</p> : null}

      <div className="cform__actions">
        <button type="button" className="cform__back" onClick={() => goTo(step - 1)} disabled={step === 0} aria-label="Back">
          ←
        </button>
        <button type="submit" className="btn btn--primary cform__next" aria-label={step < LAST ? "Next question" : undefined}>
          <span className="btn__label">{step < LAST ? "↵" : "Send"}</span>
        </button>
      </div>
      <button type="button" className="contact-form__wa" onClick={sendWhatsApp}>
        <WhatsAppIcon size={16} /> Or send it on WhatsApp
      </button>
    </motion.form>
  );
}
