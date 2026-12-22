"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { site } from "@/lib/site";

type Values = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
};

const initial: Values = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "19:00",
  guests: "2",
  notes: "",
};

const times = [
  "12:00",
  "12:30",
  "13:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

export default function ReservationForm() {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  const set =
    (key: keyof Values) =>
    (
      e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  function validate(): boolean {
    const next: Partial<Record<keyof Values, string>> = {};
    if (!values.name.trim()) next.name = "Tell us who to expect.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "We need a valid email to confirm.";
    if (!values.date) next.date = "Pick a date.";
    if (!values.time) next.time = "Pick a time.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  }

  if (sent) {
    const prettyDate = new Date(`${values.date}T12:00:00`).toLocaleDateString(
      "en-GB",
      { weekday: "long", day: "numeric", month: "long" },
    );

    return (
      <div className="form__success" role="status">
        <h3>Request received</h3>
        <p style={{ margin: 0, color: "var(--bone-dim)" }}>
          Thank you, {values.name.split(" ")[0]}. We have your request for{" "}
          {values.guests} {values.guests === "1" ? "guest" : "guests"} on{" "}
          {prettyDate} at {values.time}. The team confirms by email within the
          hour — if it is urgent, call{" "}
          <a href={site.phoneHref} style={{ color: "var(--brass)" }}>
            {site.phone}
          </a>
          .
        </p>
        <button
          className="btn btn--ghost"
          onClick={() => {
            setValues(initial);
            setSent(false);
          }}
        >
          Make another booking
        </button>
        <p className="form__note">
          This is a demo form — nothing was sent anywhere.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field-row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={set("name")}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <span className="field__error" id="name-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={set("email")}
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <span className="field__error" id="email-error">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="phone">Phone (optional)</label>
          <input
            id="phone"
            name="phone"
            value={values.phone}
            onChange={set("phone")}
            autoComplete="tel"
          />
        </div>

        <div className="field">
          <label htmlFor="guests">Guests</label>
          <select id="guests" value={values.guests} onChange={set("guests")}>
            {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            min={today}
            value={values.date}
            onChange={set("date")}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <span className="field__error" id="date-error">
              {errors.date}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="time">Time</label>
          <select id="time" value={values.time} onChange={set("time")}>
            {times.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="notes">Allergies or occasion (optional)</label>
        <textarea
          id="notes"
          value={values.notes}
          onChange={set("notes")}
          placeholder="Shellfish allergy, birthday, wheelchair access…"
        />
      </div>

      <button className="btn btn--solid" type="submit">
        Request this table
      </button>

      <p className="form__note">
        {site.bookingNote} Demo form — no data leaves this page.
      </p>
    </form>
  );
}
