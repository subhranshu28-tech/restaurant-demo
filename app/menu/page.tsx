import type { Metadata } from "next";
import Link from "next/link";
import MenuExplorer from "@/components/MenuExplorer";
import { menu, totalDishes } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Ember & Bone menu: starters, parrilla cuts, bone-in specialities, sides, desserts and the cellar list.",
};

export default function MenuPage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">The menu</p>
          <h1>
            Everything passes
            <br />
            <span className="italic">over the coals.</span>
          </h1>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            {totalDishes} dishes, four bone-in cuts and a cellar that leans
            Argentine. Prices in pounds. Filter below if you need to.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <MenuExplorer sections={menu} totalDishes={totalDishes} />
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>
            Hungry yet?
            <br />
            <span className="italic">We thought so.</span>
          </h2>
          <div
            className="hero__actions"
            style={{ justifyContent: "center", marginTop: "1.5rem" }}
          >
            <Link href="/reserve" className="btn btn--solid">
              Book a table
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
