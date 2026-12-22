"use client";

import { useCallback, useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import type { Shot } from "@/lib/gallery";

export default function GalleryGrid({ shots }: { shots: Shot[] }) {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir: number) =>
      setIndex((i) =>
        i === null ? i : (i + dir + shots.length) % shots.length,
      ),
    [shots.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  return (
    <>
      <div className="gallery-grid">
        {shots.map((shot, i) => (
          <button
            key={shot.src}
            className="gallery-item"
            onClick={() => setIndex(i)}
            aria-label={`Open image: ${shot.caption}`}
          >
            <img
              src={asset(shot.src)}
              alt={shot.alt}
              loading={i > 2 ? "lazy" : "eager"}
            />
          </button>
        ))}
      </div>

      {index !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={shots[index].caption}
          onClick={close}
        >
          <img
            src={asset(shots[index].src)}
            alt={shots[index].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button className="lightbox__close" onClick={close} aria-label="Close">
            ✕
          </button>
          <div className="lightbox__nav" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => step(-1)} aria-label="Previous image">
              ← Prev
            </button>
            <button onClick={() => step(1)} aria-label="Next image">
              Next →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
