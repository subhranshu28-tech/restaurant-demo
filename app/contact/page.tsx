import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Find Ember & Bone in Shoreditch: address, opening hours, transport and private dining.",
};

export default function ContactPage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Visit</p>
          <h1>
            Behind the black door
            <br />
            <span className="italic">on Kiln Yard.</span>
          </h1>
        </div>
      </header>

      <section className="section">
        <div className="wrap split">
          <div data-reveal>
            <h2>
              {site.address.line1}
              <br />
              {site.address.line2}
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              Two minutes from Hoxton Overground. Turn off the high street at the
              old foundry, walk to the end of the yard — we are the door with no
              sign.
            </p>

            <div className="hero__actions" style={{ marginTop: "1.75rem" }}>
              <a
                className="btn btn--solid"
                href={site.address.maps}
                target="_blank"
                rel="noreferrer"
              >
                Open in maps
              </a>
              <a className="btn btn--ghost" href={site.phoneHref}>
                Call us
              </a>
            </div>

            <div style={{ marginTop: "3rem" }}>
              <p className="eyebrow">Getting here</p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "grid",
                  gap: "0.9rem",
                  color: "var(--bone-dim)",
                }}
              >
                <li>
                  <strong style={{ color: "var(--bone)" }}>Overground</strong> ·
                  Hoxton, 3 minutes on foot
                </li>
                <li>
                  <strong style={{ color: "var(--bone)" }}>Tube</strong> · Old
                  Street (Northern), 12 minutes
                </li>
                <li>
                  <strong style={{ color: "var(--bone)" }}>Bus</strong> · 149,
                  242, 243 to Kingsland Road
                </li>
                <li>
                  <strong style={{ color: "var(--bone)" }}>Parking</strong> · No
                  on-site parking; NCP at Great Eastern Street
                </li>
              </ul>
            </div>
          </div>

          <div className="panel" data-reveal>
            <div>
              <p className="eyebrow">Hours</p>
              <dl className="hours">
                {site.hours.map((h) => (
                  <div key={h.day}>
                    <dt>{h.day}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="form__note" style={{ marginTop: "1rem" }}>
                {site.kitchenNote}
              </p>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
                Private dining
              </p>
              <p style={{ margin: 0, color: "var(--bone-dim)" }}>
                The cellar seats fourteen around one table, with its own grill
                and its own list. Minimum spend applies Thursday to Saturday.
              </p>
              <p style={{ marginTop: "0.75rem" }}>
                <a href={`mailto:${site.email}`} style={{ color: "var(--brass)" }}>
                  {site.email}
                </a>
              </p>
            </div>

            <div>
              <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
                Accessibility
              </p>
              <p style={{ margin: 0, color: "var(--bone-dim)" }}>
                Step-free entrance, accessible WC, and a ground-floor table that
                can be reserved for wheelchair users. Tell us when you book.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="frame frame--wide" data-reveal>
            <img
              src={asset("/images/table.jpg")}
              alt="A table laid for service, with wine glasses and a plated dish"
              loading="lazy"
            />
          </div>
          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <Link href="/reserve" className="btn btn--solid">
              Book a table
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
