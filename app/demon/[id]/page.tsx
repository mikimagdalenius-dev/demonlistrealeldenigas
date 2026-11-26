import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { pointsFromDemon } from "@/lib/points";
import { safeHref, videoHost } from "@/lib/url";
import { youtubeEmbedUrl } from "@/lib/youtube";
import Link from "next/link";
import { CatNum } from "@/components/catalog";
import { PcSidebar } from "@/components/pc-sidebar";

// ISR 60s. editDemon invalida "/" pero no "/demon/[id]" individual; aquí el
// 60s actúa como ventana máxima de inconsistencia tras un edit.
export const revalidate = 60;

export default async function DemonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const demonId = Number(id);
  if (!Number.isInteger(demonId) || demonId < 1) notFound();

  const demon = await prisma.demon.findUnique({
    where: { id: demonId },
    include: {
      completions: {
        include: { player: { select: { name: true } } },
        orderBy: { createdAt: "asc" },
      },
      progresses: {
        include: { player: { select: { name: true } } },
        orderBy: { percentage: "desc" },
      },
      positionHistory: {
        orderBy: { changedAt: "asc" },
      },
    },
  });
  if (!demon) notFound();

  // Vecinos para las flechas ‹ › del título (diseño clásico)
  const neighbours = await prisma.demon.findMany({
    where: { position: { in: [demon.position - 1, demon.position + 1] } },
    select: { id: true, position: true },
  });
  const prevDemon = neighbours.find((n) => n.position === demon.position - 1);
  const nextDemon = neighbours.find((n) => n.position === demon.position + 1);

  const points = pointsFromDemon(demon.position);
  const embedUrl = youtubeEmbedUrl(demon.videoUrl);

  // Agrupar historial: posición inicial + cambios
  const history = demon.positionHistory;

  // Calcular máximo/mínimo para la barra visual
  const allPositions = history.map((h) => h.position);
  const peakPos = allPositions.length > 0 ? Math.min(...allPositions) : demon.position;
  const worstPos = allPositions.length > 0 ? Math.max(...allPositions) : demon.position;

  const dateFmt = (d: Date) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <>
    <div className="only-cat" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <Link href="/" className="pc-back">
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <path d="M13 5H1M5 1 1 5l4 4" />
        </svg>
        Back to the list
      </Link>

      {/* Header */}
      <article className={`pc-detail-head ${demon.position === 1 ? "is-lead" : ""}`}>
        <div>
          <CatNum n={demon.position} />
          <h1 className="pc-demon-title" style={{ marginBottom: 0 }}>{demon.name}</h1>
          <div className="pc-demon-meta">
            published by <strong>{demon.publisherName}</strong>
          </div>
          <dl className="pc-facts">
            <div>
              <dt className="pc-caps">Points</dt>
              <dd>{points}</dd>
            </div>
            <div>
              <dt className="pc-caps">Completions</dt>
              <dd>{demon.completions.length}</dd>
            </div>
            <div>
              <dt className="pc-caps">Peak</dt>
              <dd>#{peakPos}</dd>
            </div>
            {allPositions.length > 1 && worstPos !== peakPos && (
              <div>
                <dt className="pc-caps">Worst</dt>
                <dd>#{worstPos}</dd>
              </div>
            )}
          </dl>
          {!embedUrl && demon.videoUrl && (
            <div style={{ marginTop: 24 }}>
              <a href={safeHref(demon.videoUrl)} target="_blank" rel="noreferrer" className="pc-btn">
                Watch video
              </a>
            </div>
          )}
        </div>
        {/* Video embed */}
        {embedUrl && (
          <iframe
            src={embedUrl}
            title={`${demon.name} video`}
            className="pc-embed"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </article>

      <div className="pc-two-col">
        {/* Completions */}
        <section>
          <div className="pc-section-head pc-caps">
            <span>Completions</span>
            <span className="pc-num">{demon.completions.length}</span>
          </div>
          <div className="pc-card">
            {demon.completions.length === 0 ? (
              <div className="pc-empty">No completions yet.</div>
            ) : (
              <table className="pc-table">
                <thead>
                  <tr>
                    <th>Player</th>
                    <th className="is-right">Video</th>
                  </tr>
                </thead>
                <tbody>
                  {demon.completions.map((c) => (
                    <tr key={c.id}>
                      <td className="is-strong">{c.player.name}</td>
                      <td className="is-right">
                        {c.videoUrl ? (
                          <a href={safeHref(c.videoUrl)} target="_blank" rel="noreferrer">
                            Watch
                          </a>
                        ) : (
                          <span className="is-muted">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Progress */}
        <section>
          <div className="pc-section-head pc-caps">
            <span>Records</span>
            <span className="pc-num">{demon.progresses.length}</span>
          </div>
          <div className="pc-card">
            {demon.progresses.length === 0 ? (
              <div className="pc-empty">No records yet.</div>
            ) : (
              <table className="pc-table">
                <thead>
                  <tr>
                    <th>Player</th>
                    <th className="is-right">%</th>
                  </tr>
                </thead>
                <tbody>
                  {demon.progresses.map((p) => (
                    <tr key={p.id}>
                      <td className="is-strong">{p.player.name}</td>
                      <td className="is-right pc-pct">{p.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </div>

      {/* Position History */}
      <section>
        <div className="pc-section-head pc-caps">
          <span>Position History</span>
        </div>
        <div className="pc-card">
          {history.length === 0 ? (
            <div className="pc-empty">No position changes recorded yet.</div>
          ) : (
            history.map((h, i) => {
              const prev = history[i - 1];
              const diff = prev ? h.position - prev.position : 0;
              const isFirst = i === 0;
              return (
                <div key={h.id} className="pc-history-row">
                  <span className="pc-history-pos">#{h.position}</span>
                  <span className={isFirst ? "pc-flat" : diff < 0 ? "pc-up" : diff > 0 ? "pc-down" : "pc-flat"}>
                    {isFirst ? "debut" : diff < 0 ? `up ${Math.abs(diff)}` : diff > 0 ? `down ${diff}` : "no change"}
                  </span>
                  <span className="pc-caps pc-num" style={{ marginLeft: "auto" }}>
                    {new Date(h.changedAt).toLocaleDateString("en-GB", {
                      day: "2-digit", month: "short", year: "numeric",
                    })}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>

    {/* ── Diseño clásico (calco de la página de demon de Pointercrate) ── */}
    <div className="only-pc pcr-container pcr-page">
      <div className="pcr-left">
        <section className="pcr-panel">
          <div className="pcr-underlined">
            <h1 className="pcr-demon-heading">
              {prevDemon ? <Link href={`/demon/${prevDemon.id}`} aria-label="Previous demon">&#8249;</Link> : <span />}
              <span>{demon.name}</span>
              {nextDemon ? <Link href={`/demon/${nextDemon.id}`} aria-label="Next demon">&#8250;</Link> : <span />}
            </h1>
            <h3>published by <span className="pcr-under">{demon.publisherName}</span></h3>
          </div>
          {embedUrl ? (
            <iframe
              className="pcr-video"
              src={embedUrl}
              title={`${demon.name} video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : demon.videoUrl ? (
            <p><a className="pcr-link" href={safeHref(demon.videoUrl)} target="_blank" rel="noreferrer">Watch the video</a></p>
          ) : null}
          <div className="pcr-level-info pcr-underlined">
            <span><b>Position</b><br />#{demon.position}</span>
            <span><b>Demonlist score</b><br />{points.toFixed(2)}</span>
            <span><b>Completions</b><br />{demon.completions.length}</span>
            <span><b>Best position</b><br />#{peakPos}</span>
            {worstPos !== peakPos && <span><b>Worst position</b><br />#{worstPos}</span>}
          </div>
        </section>

        <section className="pcr-panel">
          <h2 className="pcr-underlined">Position History</h2>
          {history.length === 0 ? (
            <h3>No position changes recorded yet.</h3>
          ) : (
            <table className="pcr-table pcr-history">
              <tbody>
                <tr><th>Date</th><th>Change</th><th>New Position</th></tr>
                {history.map((h, i) => {
                  const diff = i > 0 ? h.position - history[i - 1].position : 0;
                  const cls = i === 0 ? "" : diff < 0 ? "moved-up" : diff > 0 ? "moved-down" : "";
                  return (
                    <tr key={h.id} className={cls}>
                      <td>{dateFmt(h.changedAt)}</td>
                      <td>{i === 0 ? "Added" : diff < 0 ? `+${-diff}` : diff > 0 ? `-${diff}` : "0"}</td>
                      <td>{h.position}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>

        <section className="pcr-panel">
          <div className="pcr-underlined">
            <h2>Records</h2>
            <h3>Full completions give {points} points. Progress is listed, but gives none.</h3>
            {(demon.completions.length > 0 || demon.progresses.length > 0) && (
              <h4>{demon.completions.length + demon.progresses.length} records registered, out of which {demon.completions.length} are 100%</h4>
            )}
          </div>
          {demon.completions.length === 0 && demon.progresses.length === 0 ? (
            <h3>No records on this demon yet!</h3>
          ) : (
            <table className="pcr-table">
              <tbody>
                <tr><th>Record Holder</th><th>Progress</th><th className="pcr-hide-mobile">Video Proof</th></tr>
                {demon.completions.map((c) => (
                  <tr key={`c${c.id}`} style={{ fontWeight: "bold" }}>
                    <td>{c.player.name}</td>
                    <td>100%</td>
                    <td className="pcr-hide-mobile">
                      {c.videoUrl ? <a className="pcr-link" href={safeHref(c.videoUrl)} target="_blank" rel="noreferrer">{videoHost(c.videoUrl)}</a> : "-"}
                    </td>
                  </tr>
                ))}
                {demon.progresses.map((p) => (
                  <tr key={`p${p.id}`}>
                    <td>{p.player.name}</td>
                    <td>{p.percentage}%</td>
                    <td className="pcr-hide-mobile">-</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
      <PcSidebar />
    </div>
    </>
  );
}
