import Link from "next/link";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";
import { menu } from "@/lib/menu";

const cuts = [
  {
    name: "Bife de Chorizo",
    price: "38",
    description:
      "Sirloin, 35-day dry-aged, 300g. Deep crust, butter-soft centre.",
    img: "/images/cut-ribeye.jpg",
    alt: "Sirloin steak with chips",
  },
  {
    name: "Costilla de Ternera",
    price: "44",
    description:
      "Short rib, braised twelve hours then finished over coals. For two.",
    img: "/images/cut-shortrib.jpg",
    alt: "Slow-braised short rib with pickles and fries",
  },
  {
    name: "Chuleta de Lomo",
    price: "7.00 / 100g",
    description:
      "Bone-in sirloin, 600g. Salt, fire, and nothing else.",
    img: "/images/cut-thick.jpg",
    alt: "Thick-cut chop with potatoes and greens",
  },
];

const preview = menu.find((s) => s.id === "parrilla")!.items.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__media">
          <img
            src={asset("/images/hero.jpg")}
            alt="Sliced dry-aged steak resting on a wooden board"
          />
        </div>
        <div className="hero__scrim" />

        <div className="wrap hero__inner">
          <p className="eyebrow">Shoreditch, London · Est. 2019</p>
          <h1>
            Cooked by fire.
            <br />
            <span className="italic">Served without ceremony.</span>
          </h1>
          <p className="lede">
            A live-fire steakhouse. Beef we age ourselves, cooked over Argentine
            charcoal, carved at the table — and a cellar built for long evenings.
          </p>

          <div className="hero__actions">
            <Link href="/reserve" className="btn btn--solid">
              Book a table
            </Link>
            <Link href="/menu" className="btn btn--ghost">
              See the menu
            </Link>
          </div>

          <div className="hero__meta">
            <div>
              Open tonight
              <strong>17:00 — 23:00</strong>
            </div>
            <div>
              Find us
              <strong>{site.address.line1}, E2</strong>
            </div>
            <div>
              The board
              <strong>4 bone-in cuts</strong>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((n) => (
            <span key={n}>
              <span>Dry-aged 40 days</span>
              <span>Argentine charcoal</span>
              <span>Hand-cut to order</span>
              <span>Bone marrow butter</span>
              <span>Malbec-led cellar</span>
              <span>No shortcuts</span>
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap split split--media-right">
          <div data-reveal>
            <p className="eyebrow">The idea</p>
            <h2>
              Three ingredients:
              <br />
              <span className="italic">beef, salt, fire.</span>
            </h2>
            <p className="lede" style={{ marginTop: "1.5rem" }}>
              We buy whole carcasses from farms we can name, age them in our own
              room behind the bar, and cook them the way the pampas has for two
              hundred years — slowly, over coals, with nothing to hide behind.
            </p>
            <p style={{ color: "var(--bone-faint)", maxWidth: "52ch" }}>
              No foams. No tweezers. Just a grill, a sharp knife and enough time.
            </p>
            <Link
              href="/story"
              className="btn btn--quiet"
              style={{ marginTop: "1.5rem" }}
            >
              Our story
            </Link>
          </div>

          <div className="frame frame--wide" data-reveal>
            <img
              src={asset("/images/room.jpg")}
              alt="The dining room, with leather booths and a lit wine wall"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <hr className="rule" />

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">The board</p>
              <h2>Three cuts to start with</h2>
            </div>
            <p className="lede">
              Everything is served with bone marrow butter and a bowl of
              chimichurri. Ask what came off the grill today.
            </p>
          </div>

          <div className="cuts">
            {cuts.map((cut) => (
              <article className="cut" key={cut.name} data-reveal>
                <div className="frame frame--tall">
                  <img src={asset(cut.img)} alt={cut.alt} loading="lazy" />
                </div>
                <div className="cut__meta">
                  <h3>{cut.name}</h3>
                  <span className="cut__price">{cut.price}</span>
                </div>
                <p>{cut.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">From the parrilla</p>
              <h2>A short look at the menu</h2>
            </div>
            <Link href="/menu" className="btn btn--ghost">
              Full menu
            </Link>
          </div>

          <div className="menu-list">
            {preview.map((dish) => (
              <article className="dish" key={dish.name} data-reveal>
                <div>
                  <div className="dish__head">
                    <span className="dish__name">{dish.name}</span>
                    {dish.signature && <span className="tag">House cut</span>}
                  </div>
                  <p className="dish__desc">{dish.description}</p>
                </div>
                <span className="dish__price">{dish.price}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__media">
          <img
            src={asset("/images/pass.jpg")}
            alt="Copper extraction hoods over the open grill"
            loading="lazy"
          />
        </div>
        <div className="wrap">
          <p className="eyebrow" style={{ justifyContent: "center" }}>
            Tonight
          </p>
          <h2>
            The fire is already lit.
            <br />
            <span className="italic">Save yourself a seat.</span>
          </h2>
          <p className="lede">
            Tables of up to eight, Tuesday to Sunday. Book online in under a
            minute, or call and talk to a human.
          </p>
          <div
            className="hero__actions"
            style={{ justifyContent: "center" }}
          >
            <Link href="/reserve" className="btn btn--solid">
              Book a table
            </Link>
            <a href={site.phoneHref} className="btn btn--ghost">
              {site.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap split">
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
          </div>

          <div data-reveal>
            <p className="eyebrow">Find us</p>
            <h2>
              38 Kiln Yard,
              <br />
              <span className="italic">Shoreditch.</span>
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              Two minutes from Hoxton station, behind the old brass foundry.
              Look for the black door with no sign — that is the one.
            </p>
            <div className="hero__actions" style={{ marginTop: "1.75rem" }}>
              <a
                className="btn btn--ghost"
                href={site.address.maps}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
              </a>
              <Link href="/contact" className="btn btn--quiet">
                Visiting details
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
