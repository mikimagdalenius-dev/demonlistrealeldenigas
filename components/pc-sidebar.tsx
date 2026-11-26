import Link from "next/link";

// Columna derecha del diseño clásico (como el <aside> de Pointercrate), con nuestras cosas.
export function PcSidebar({ stats }: { stats?: { demons: number; players: number; completions: number } }) {
  return (
    <aside className="pcr-right">
      {stats && (
        <section className="pcr-panel">
          <h2 className="pcr-underlined">List Info</h2>
          <p>The private demonlist of the Eldenigas. Contact the list admins if something is wrong or you want to see a specific thing changed.</p>
          <ul className="pcr-info-list">
            <li><b>{stats.demons}</b> demons</li>
            <li><b>{stats.players}</b> players</li>
            <li><b>{stats.completions}</b> completions</li>
          </ul>
        </section>
      )}
      <section className="pcr-panel">
        <h2 className="pcr-underlined">Points</h2>
        <p>Only full completions give points: the #1 gives 500 and the #75 gives 10, with most of them at the top. Progress (%) is shown, but gives no points.</p>
      </section>
      <section className="pcr-panel">
        <h2 className="pcr-underlined">Submit</h2>
        <p>Beat a demon or got a new best? Submit a new demon, a completion or your progress with a video, and the admins will add it.</p>
        <Link className="pcr-button" href="/submit">Submit a record!</Link>
      </section>
      <section className="pcr-panel">
        <h2 className="pcr-underlined">Stats Viewer</h2>
        <p>Get a detailed overview of who completed the most, and the hardest demons!</p>
        <Link className="pcr-button" href="/players">Open the stats viewer!</Link>
      </section>
    </aside>
  );
}
