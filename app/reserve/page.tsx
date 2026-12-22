import type { Metadata } from "next";
import ReservationForm from "@/components/ReservationForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reserve",
  description:
    "Book a table at Ember & Bone. Tables of up to eight, Tuesday to Sunday.",
};

export default function ReservePage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Reservations</p>
          <h1>
            Take a seat
            <br />
            <span className="italic">by the fire.</span>
          </h1>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            Requests are confirmed by email within the hour. Same-day bookings
            are best made by phone.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap split split--media-right">
          <ReservationForm />

          <aside className="panel" data-reveal>
            <div>
              <p className="eyebrow">Good to know</p>
              <dl className="hours">
                {site.hours.map((h) => (
                  <div key={h.day}>
                    <dt>{h.day}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
                Prefer to talk?
              </p>
              <p style={{ margin: 0 }}>
                <a href={site.phoneHref} style={{ color: "var(--brass)" }}>
                  {site.phone}
                </a>
              </p>
              <p className="form__note" style={{ marginTop: "0.5rem" }}>
                Lines open from 11:00. We answer between services too.
              </p>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
                Larger tables
              </p>
              <p style={{ margin: 0, color: "var(--bone-dim)" }}>
                {site.bookingNote} Email{" "}
                <a
                  href={`mailto:${site.email}`}
                  style={{ color: "var(--brass)" }}
                >
                  {site.email}
                </a>
                .
              </p>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
                Cancellations
              </p>
              <p style={{ margin: 0, color: "var(--bone-dim)" }}>
                Free up to 24 hours before. After that we ask for £25 per seat —
                the beef is already ageing.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
