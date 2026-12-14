"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** A labelled line to write on. The underline fills in blue once it has something in it. */
export function Field({
  n,
  label,
  optional,
  name,
  placeholder,
  type = "text",
  multiline,
  autoComplete,
}: {
  n: number;
  label: string;
  optional?: boolean;
  name: string;
  placeholder: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className={`ff${multiline ? " ff--wide" : ""}`}>
      <span className="ff__label">
        <i>{String(n).padStart(2, "0")}</i>
        {label}
        {optional ? <em> · optional</em> : null}
      </span>
      {multiline ? (
        <textarea name={name} placeholder={placeholder} rows={3} className="ff__input" data-label={label} />
      ) : (
        <input name={name} type={type} placeholder={placeholder} className="ff__input" data-label={label} autoComplete={autoComplete} />
      )}
      <span className="ff__line" aria-hidden="true" />
    </label>
  );
}

/** Choices as pills. `multi` lets several be picked. */
export function Chips({
  options,
  value,
  onChange,
  multi = false,
  label,
}: {
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  multi?: boolean;
  label: string;
}) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <motion.button
            key={o}
            type="button"
            className={`chip${on ? " is-on" : ""}`}
            aria-pressed={on}
            whileTap={{ scale: 0.94 }}
            onClick={() => onChange(multi ? (on ? value.filter((x) => x !== o) : [...value, o]) : [o])}
          >
            <span className="chip__box" aria-hidden="true" />
            {o}
          </motion.button>
        );
      })}
    </div>
  );
}

/** A group heading inside a form. */
export function Group({ n, label, children, wide }: { n: number; label: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={`ff${wide ? " ff--wide" : ""}`}>
      <span className="ff__label">
        <i>{String(n).padStart(2, "0")}</i>
        {label}
      </span>
      {children}
    </div>
  );
}

/** The text a form sends: every filled line, then the picked choices. */
export function compose(form: HTMLFormElement, title: string, extra: [string, string[]][]) {
  const lines = [title];
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[data-label], textarea[data-label]").forEach((el) => {
    const v = el.value.trim();
    if (v) lines.push(`${el.dataset.label}: ${v}`);
  });
  for (const [label, v] of extra) if (v.length) lines.push(`${label}: ${v.join(", ")}`);
  return lines;
}
