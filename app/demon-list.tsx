"use client";

import { useState } from "react";
import Link from "next/link";
import { pointsFromDemon } from "@/lib/points";
import { safeHref, videoHost } from "@/lib/url";
import { youtubeThumbnail } from "@/lib/youtube";
import { CatNum, Points, Readout } from "@/components/catalog";
import { recentMove } from "@/lib/position";
import { PcSidebar } from "@/components/pc-sidebar";

type Demon = {
  id: number;
  position: number;
  name: string;
  videoUrl: string;
  thumbnailVideoUrl: string | null;
  publisherName: string;
  completions: { id: number; videoUrl: string; createdAt: Date | string; player: { name: string } }[];
  positionHistory: { position: number; changedAt: Date | string }[];
};

function Move({ diff }: { diff: number | null }) {
  if (diff === null) return null;
  return (
    <span className={`pc-move ${diff > 0 ? "is-up" : "is-down"}`} title={diff > 0 ? `Up ${diff}` : `Down ${-diff}`}>
      {diff > 0 ? `+${diff}` : `−${-diff}`}
    </span>
  );
}

// Subida/bajada en el diseño clásico, con los colores del historial de Pointercrate
function PcMove({ diff }: { diff: number | null }) {
  if (diff === null) return null;
  return <span className={`pcr-move ${diff > 0 ? "is-up" : "is-down"}`}>{diff > 0 ? `▲ ${diff}` : `▼ ${-diff}`}</span>;
}

// ── Componente principal ──────────────────────────────────────────────────────

export function DemonList({ demons, stats }: { demons: Demon[]; stats: { demons: number; players: number; completions: number } }) {
  const [query, setQuery] = useState("");
  const [listOpen, setListOpen] = useState(false);

  const filtered = query.trim()
    ? demons.filter((d) => d.name.toLowerCase().includes(query.trim().toLowerCase()))
    : demons;

  return (
    <>
    <div className="only-cat">
      <div className="pc-stats-bar pc-caps">
        <span><strong className="pc-num">{stats.demons}</strong>demons</span>
        <span><strong className="pc-num">{stats.players}</strong>players</span>
        <span><strong className="pc-num">{stats.completions}</strong>completions</span>
      </div>

      <input
        type="search"
        placeholder="Search demon..."
        aria-label="Search demon"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pc-search-input"
      />

      <section className="pc-list-only">
        {filtered.map((demon) => {
          // Runs válidos ordenados por fecha. Si no hay ninguno, se usa el vídeo del demon
          const completionRuns = demon.completions
            .filter((run) => run.videoUrl.trim().length > 0)
            .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

          const runs = completionRuns.length > 0
            ? completionRuns
            : [{ id: -1, videoUrl: demon.videoUrl, createdAt: "", player: { name: demon.publisherName } }];

          const points = pointsFromDemon(demon.position);
          const isTop = demon.position === 1 && !query.trim();

          const move = recentMove(demon.positionHistory);

          // Miniatura: forma parte de la fila clicable (los vídeos van en "Video proofs")
          const thumb = (
            <div className="pc-thumb-link">
              <img className="pc-thumb" src={youtubeThumbnail(demon.thumbnailVideoUrl || runs[0].videoUrl)} alt="" loading={isTop ? "eager" : "lazy"} />
            </div>
          );

          const title = (
            <div className="pc-demon-title">
              <Link href={`/demon/${demon.id}`} className="pc-demon-name-link pc-row-link">
                {demon.name}
              </Link>
            </div>
          );

          const meta = (
            <div className="pc-demon-meta">
              published by <strong>{demon.publisherName}</strong>
            </div>
          );

          // Lista de vídeos de completación
          const proofs = (
            <details className="pc-runs">
              <summary className="pc-video-btn">Video proofs ({runs.length})</summary>
              <ul className="pc-runs-list">
                {runs.map((run, runIndex) => (
                  <li key={`${demon.id}-${run.id}-${runIndex}`} className="pc-runs-item">
                    <span className="pc-runs-player">{run.player.name}</span>
                    <a href={safeHref(run.videoUrl)} target="_blank" rel="noreferrer">Watch</a>
                  </li>
                ))}
              </ul>
            </details>
          );

          if (isTop) {
            return (
              <article key={demon.id} className="pc-entry is-top">
                <div>
                  <span className="pc-num-wrap"><CatNum n={demon.position} /><Move diff={move} /></span>
                  <span className="pc-code" aria-hidden="true"><i /><i /><i /><i /><i /></span>
                  {title}
                  {meta}
                  <div className="pc-entry-top-meta">
                    <Points points={points} />
                    <Readout points={points} />
                  </div>
                  <div className="pc-entry-actions">{proofs}</div>
                </div>
                {thumb}
              </article>
            );
          }

          return (
            <article key={demon.id} className="pc-entry">
              <span className="pc-num-wrap"><CatNum n={demon.position} /><Move diff={move} /></span>
              {thumb}
              <div className="pc-entry-body">
                {title}
                {meta}
              </div>
              <div className="pc-entry-side">
                <Points points={points} />
                <Readout points={points} />
                {proofs}
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && demons.length > 0 && (
          <div className="pc-card pc-empty">
            No demons match &ldquo;{query}&rdquo;.
          </div>
        )}

        {demons.length === 0 && (
          <div className="pc-card pc-empty">No demons yet. Add one in Submit.</div>
        )}
      </section>
    </div>

    {/* ── Diseño clásico (calco de pointercrate.com/demonlist) ── */}
    <div className="only-pc">
      <div className="pcr-lists">
        <button type="button" className="pcr-lists-btn" aria-expanded={listOpen} onClick={() => setListOpen(!listOpen)}>
          Main List
        </button>
        {listOpen && (
          <div className="pcr-dropdown">
            <div className="pcr-search">
              <input placeholder="Filter..." type="text" aria-label="Filter demons" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <p>The demons the Eldenigas have beaten, hardest first. Higher positions award more points!</p>
            <ul>
              {filtered.map((d) => (
                <li key={d.id}>
                  <Link href={`/demon/${d.id}`}>#{d.position} - {d.name}<br /><i>{d.publisherName}</i></Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="pcr-container">
        <div className="pcr-left">
          {filtered.map((demon) => (
            <section key={demon.id} className="pcr-panel pcr-demon">
              <a
                className="pcr-thumb"
                href={safeHref(demon.videoUrl)}
                target="_blank"
                rel="noreferrer"
                aria-label={`${demon.name} video`}
                style={{ backgroundImage: `url('${youtubeThumbnail(demon.thumbnailVideoUrl || demon.videoUrl)}')` }}
              />
              <div className="pcr-byline">
                <h2><Link href={`/demon/${demon.id}`}>#{demon.position} &ndash; {demon.name}</Link></h2>
                <h3>published by <span className="pcr-under">{demon.publisherName}</span></h3>
                <div className="pcr-score">
                  {pointsFromDemon(demon.position).toFixed(2)} points &mdash; {demon.completions.length} {demon.completions.length === 1 ? "completion" : "completions"}
                  <PcMove diff={recentMove(demon.positionHistory)} />
                </div>
                {demon.completions.some((c) => c.videoUrl.trim()) && (
                  <details className="pcr-proofs">
                    <summary>Video proofs</summary>
                    <ul>
                      {demon.completions.filter((c) => c.videoUrl.trim()).map((c) => (
                        <li key={c.id}>
                          <b>{c.player.name}</b> &ndash;{" "}
                          <a className="pcr-link" href={safeHref(c.videoUrl)} target="_blank" rel="noreferrer">{videoHost(c.videoUrl)}</a>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </section>
          ))}
          {filtered.length === 0 && (
            <section className="pcr-panel">{demons.length ? <>No demons match &ldquo;{query}&rdquo;.</> : "No demons yet. Add one in Submit."}</section>
          )}
        </div>

        <PcSidebar stats={stats} />
      </div>
    </div>
    </>
  );
}
