import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Ember & Bone came to be: a grill, a carcass, and a stubborn belief that beef needs nothing but salt and time.",
};

const timeline = [
  {
    year: "2019",
    title: "A grill in a car park",
    body: "Mateo started with one parrilla, twelve folding chairs and a queue that would not go away. The menu was two cuts and a bowl of chimichurri.",
  },
  {
    year: "2021",
    title: "The ageing room",
    body: "We took the space behind the bar and built a proper ageing room — 2°C, constant humidity, and a lot of patience. Everything is now aged in-house.",
  },
  {
    year: "2023",
    title: "Whole animals",
    body: "We stopped buying boxes and started buying whole carcasses from three farms in Herefordshire and the Cotswolds. Nothing is wasted; the rest becomes stock, fat or staff lunch.",
  },
  {
    year: "2026",
    title: "Still the same fire",
    body: "Two grills, forty seats, one rule: if it does not need to be on the menu, it is not on the menu.",
  },
];

export default function StoryPage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Our story</p>
          <h1>
            Built around
            <br />
            <span className="italic">one fire.</span>
          </h1>
        </div>
      </header>

      <section className="section">
        <div className="wrap split split--media-right">
          <div data-reveal>
            <h2>A room, a grill, and not much else</h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              Ember &amp; Bone is a steakhouse the way a workshop is a workshop:
              tools on the wall, nothing decorative, everything used.
            </p>
            <p style={{ color: "var(--bone-faint)" }}>
              The beef comes in whole, ages behind the bar, and is cut to order
              on a board you can see from your table. The grill burns Argentine
              quebracho charcoal because it holds heat longer and tastes of
              something other than smoke. The rest is salt, time, and a sharp
              knife.
            </p>
            <p style={{ color: "var(--bone-faint)" }}>
              We keep the menu short on purpose. A kitchen that does forty things
              does none of them properly.
            </p>
          </div>
          <div className="frame frame--tall" data-reveal>
            <img
              src={asset("/images/chef.jpg")}
              alt="Head chef Mateo Ferrer in his apron"
            />
          </div>
        </div>
      </section>

      <hr className="rule" />

      <section className="section">
        <div className="wrap split">
          <div className="frame frame--wide" data-reveal>
            <img
              src={asset("/images/plating.jpg")}
              alt="A chef plating a course under copper lamps"
              loading="lazy"
            />
          </div>
          <div data-reveal>
            <p className="eyebrow">The chef</p>
            <h2>Mateo Ferrer</h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              “I grew up in Mendoza, where nobody asks how long you cooked the
              steak. They ask whether you built the fire properly.”
            </p>
            <p style={{ color: "var(--bone-faint)" }}>
              Mateo cooked in Buenos Aires and San Sebastián before moving to
              London in 2016. He has been cooking over the same kind of grill for
              twenty-two years and still refuses to use a thermometer.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Timeline</p>
              <h2>Seven years, four grills</h2>
            </div>
          </div>

          <div className="menu-list">
            {timeline.map((item) => (
              <article className="dish" key={item.year} data-reveal>
                <div>
                  <div className="dish__head">
                    <span className="dish__name">{item.title}</span>
                    <span className="tag">{item.year}</span>
                  </div>
                  <p className="dish__desc">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__media">
          <img
            src={asset("/images/table.jpg")}
            alt="A table mid-service, plates and wine glasses"
            loading="lazy"
          />
        </div>
        <div className="wrap">
          <h2>
            Come and see it
            <br />
            <span className="italic">for yourself.</span>
          </h2>
          <div
            className="hero__actions"
            style={{ justifyContent: "center", marginTop: "1.5rem" }}
          >
            <Link href="/reserve" className="btn btn--solid">
              Book a table
            </Link>
            <Link href="/gallery" className="btn btn--ghost">
              See the room
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
