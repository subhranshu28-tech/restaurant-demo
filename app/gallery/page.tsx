import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import { gallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "The room, the fire and the plates at Ember & Bone, Shoreditch.",
};

export default function GalleryPage() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Gallery</p>
          <h1>
            Low light,
            <br />
            <span className="italic">high heat.</span>
          </h1>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            Photographs from a normal service. No styling, no stand-ins.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <GalleryGrid shots={gallery} />
        </div>
      </section>
    </>
  );
}
