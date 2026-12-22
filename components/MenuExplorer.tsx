"use client";

import { useMemo, useState } from "react";
import { dietLabels, type Diet, type MenuSection } from "@/lib/menu";

type Props = {
  sections: MenuSection[];
  totalDishes: number;
};

const diets = Object.keys(dietLabels) as Diet[];

export default function MenuExplorer({ sections, totalDishes }: Props) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const [filters, setFilters] = useState<Diet[]>([]);

  const section = sections.find((s) => s.id === active) ?? sections[0];

  const matches = useMemo(() => {
    if (!filters.length) return section.items.length;
    return section.items.filter((d) =>
      filters.every((f) => d.diet?.includes(f)),
    ).length;
  }, [filters, section]);

  const toggle = (d: Diet) =>
    setFilters((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d],
    );

  return (
    <div>
      <div className="menu-tabs" role="tablist" aria-label="Menu sections">
        {sections.map((s) => (
          <button
            key={s.id}
            role="tab"
            className="menu-tab"
            aria-selected={s.id === active}
            aria-controls={`panel-${s.id}`}
            id={`tab-${s.id}`}
            onClick={() => setActive(s.id)}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="diet-bar">
        <span className="diet-bar__label">Filter</span>
        {diets.map((d) => (
          <button
            key={d}
            className="chip"
            aria-pressed={filters.includes(d)}
            onClick={() => toggle(d)}
          >
            {dietLabels[d]}
          </button>
        ))}
        <span className="diet-count" aria-live="polite">
          {filters.length
            ? `${matches} of ${section.items.length} suit you`
            : `${totalDishes} dishes across the menu`}
        </span>
      </div>

      <div
        role="tabpanel"
        id={`panel-${section.id}`}
        aria-labelledby={`tab-${section.id}`}
      >
        <p className="muted small" style={{ marginTop: 0 }}>
          {section.note}
        </p>
        <div className="menu-list">
          {section.items.map((dish) => {
            const hidden =
              filters.length > 0 &&
              !filters.every((f) => dish.diet?.includes(f));

            return (
              <article
                key={dish.name}
                className="dish"
                data-hidden={hidden}
                aria-hidden={hidden}
              >
                <div>
                  <div className="dish__head">
                    <span className="dish__name">{dish.name}</span>
                    {dish.signature && <span className="tag">House cut</span>}
                  </div>
                  <p className="dish__desc">{dish.description}</p>
                </div>
                <span className="dish__price">{dish.price}</span>
              </article>
            );
          })}
        </div>
      </div>

      <p className="form__note" style={{ marginTop: "2rem" }}>
        Please tell us about allergies when you book — the kitchen adapts most
        dishes, but not all of them.
      </p>
    </div>
  );
}
