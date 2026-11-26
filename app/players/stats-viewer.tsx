"use client";

import { Fragment, useState } from "react";
import Link from "next/link";

type DemonRef = { id: number; name: string; position: number };

export type ViewerRow = {
  id: number;
  name: string;
  points: number;
  completed: DemonRef[]; // de más difícil a más fácil
  progress: (DemonRef & { percentage: number })[];
};

// Calco del Stats Viewer de Pointercrate: lista de jugadores a la izquierda y ficha a la derecha.
export function StatsViewer({ rows }: { rows: ViewerRow[] }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(rows[0]?.id ?? null);

  const q = query.trim().toLowerCase();
  const ranked = rows.map((r, i) => ({ ...r, rank: i + 1 }));
  const visible = q ? ranked.filter((r) => r.name.toLowerCase().includes(q)) : ranked;
  const player = ranked.find((r) => r.id === selectedId) ?? null;

  return (
    <section className="pcr-panel pcr-viewer">
      <h2 className="pcr-underlined">Stats Viewer &ndash; Eldenigas</h2>
      <div className="pcr-viewer-body">
        <div className="pcr-paginator">
          <div className="pcr-search">
            <input placeholder="Enter to search..." type="text" aria-label="Search player" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <ul className="pcr-selection-list">
            {visible.map((r) => (
              <li key={r.id}>
                <button type="button" className={r.id === selectedId ? "is-active" : undefined} onClick={() => setSelectedId(r.id)}>
                  <b>#{r.rank}</b> {r.name} <i>{r.points.toFixed(2)}</i>
                </button>
              </li>
            ))}
            {visible.length === 0 && <li className="pcr-muted">No players found.</li>}
          </ul>
        </div>

        <div className="pcr-viewer-content">
          {!player ? (
            <p>No players yet.</p>
          ) : (
            <>
              <h2>{player.name}</h2>
              <div className="pcr-stats-grid">
                <span><b>Demonlist rank</b><br />{player.rank}</span>
                <span><b>Demonlist score</b><br />{player.points.toFixed(2)}</span>
                <span><b>Demonlist stats</b><br />{player.completed.length} completed, {player.progress.length} in progress</span>
                <span>
                  <b>Hardest demon</b><br />
                  {player.completed[0] ? <Link href={`/demon/${player.completed[0].id}`}>{player.completed[0].name}</Link> : "None"}
                </span>
              </div>

              <h3>Demons completed</h3>
              <p className="pcr-demon-cloud">
                {player.completed.length === 0
                  ? "None"
                  : player.completed.map((d, i) => (
                      <Fragment key={d.id}>
                        {i > 0 && " - "}
                        {/* El top 5 (los que más puntúan) en negrita, como los de la lista principal en Pointercrate */}
                        <Link href={`/demon/${d.id}`} className={i < 5 ? "is-top" : undefined}>{d.name}</Link>
                      </Fragment>
                    ))}
              </p>

              <h3>Progress on</h3>
              <p className="pcr-demon-cloud">
                {player.progress.length === 0
                  ? "None"
                  : player.progress.map((d, i) => (
                      <Fragment key={d.id}>
                        {i > 0 && " - "}
                        <Link href={`/demon/${d.id}`}>{d.name}</Link> ({d.percentage}%)
                      </Fragment>
                    ))}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
