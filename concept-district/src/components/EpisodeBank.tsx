"use client";

import { useMemo, useState } from "react";
import { districts, episodeBank } from "@/lib/content";

const filters = [
  { id: "all", label: "All districts" },
  ...districts.map((district) => ({ id: district.id, label: district.name })),
  { id: "across", label: "Cross-district" },
];

export function EpisodeBank() {
  const [filter, setFilter] = useState("all");
  const episodes = useMemo(
    () => (filter === "all" ? episodeBank : episodeBank.filter((episode) => episode.district === filter)),
    [filter],
  );

  return (
    <div className="episode-bank">
      <div className="filter-row" role="tablist" aria-label="Filter concept episodes">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={filter === item.id ? "filter-chip is-active" : "filter-chip"}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ol className="episode-list">
        {episodes.map((episode, index) => (
          <li key={episode.topic}>
            <span className="episode-number">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="kicker">
                {episode.districtName} · Upcoming / Concept Programming
              </p>
              <h3>{episode.topic}</h3>
              <p>{episode.angle}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
