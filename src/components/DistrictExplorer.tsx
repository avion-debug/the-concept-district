"use client";

import { useMemo, useState } from "react";
import { districts, type DistrictId } from "@/lib/content";

export function DistrictExplorer() {
  const [activeId, setActiveId] = useState<DistrictId | "all">("all");
  const visible = useMemo(
    () => (activeId === "all" ? districts : districts.filter((district) => district.id === activeId)),
    [activeId],
  );
  const selected = districts.find((district) => district.id === activeId) ?? districts[0];

  return (
    <div className="explorer">
      <div className="filter-row" role="tablist" aria-label="Filter districts">
        <button
          type="button"
          role="tab"
          aria-selected={activeId === "all"}
          className={activeId === "all" ? "filter-chip is-active" : "filter-chip"}
          onClick={() => setActiveId("all")}
        >
          All districts
        </button>
        {districts.map((district) => (
          <button
            key={district.id}
            type="button"
            role="tab"
            aria-selected={activeId === district.id}
            className={activeId === district.id ? "filter-chip is-active" : "filter-chip"}
            onClick={() => setActiveId(district.id)}
          >
            {district.name}
          </button>
        ))}
      </div>

      {activeId !== "all" ? (
        <article className="district-feature" style={{ ["--district" as string]: selected.color }}>
          <p className="kicker">{selected.category}</p>
          <h3>{selected.name}</h3>
          <p className="district-tagline">{selected.tagline}</p>
          <p className="lede">{selected.purpose}</p>
          <div className="district-columns">
            <div>
              <h4>Coverage</h4>
              <ul>
                {selected.coverage.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Recurring formats</h4>
              <ul className="format-list">
                {selected.formats.map((format) => (
                  <li key={format.name}>
                    <strong>{format.name}</strong>
                    <span>{format.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="principle-note">{selected.principle}</p>
              {"note" in selected && selected.note ? <p className="muted-note">{selected.note}</p> : null}
            </div>
          </div>
        </article>
      ) : (
        <div className="district-grid">
          {visible.map((district, index) => (
            <button
              key={district.id}
              type="button"
              className="district-card"
              style={{ ["--district" as string]: district.color }}
              onClick={() => setActiveId(district.id)}
            >
              <span className="district-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="kicker">{district.category}</span>
              <strong>{district.name}</strong>
              <em>{district.tagline}</em>
              <span className="card-purpose">{district.purpose}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
