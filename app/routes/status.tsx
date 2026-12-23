import { env } from "cloudflare:workers";
import type { Route } from "./+types/status";
import { FIRST_DAY } from "~/server/opendata";

export function meta() {
  return [{ title: "Data status · TTC Late Note" }];
}

// Don't count the delays table here: that reads all of its ~200,000 rows, and
// the free plan allows 5 million a day.
export async function loader() {
  const { results: delays } = await env.DB.prepare(
    `SELECT mode, last_synced_date AS last_day FROM sync_state ORDER BY mode`,
  ).all<{ mode: string; last_day: string }>();

  const alerts = await env.DB.prepare(
    `SELECT (SELECT COUNT(*) FROM alerts) AS rows,
            (SELECT MIN(first_seen) FROM alerts) AS first_seen,
            (SELECT MAX(last_seen) FROM alerts) AS last_seen`,
  ).first<{ rows: number; first_seen: string | null; last_seen: string | null }>();

  return { firstDay: FIRST_DAY, delays, alerts };
}

export default function Status({ loaderData }: Route.ComponentProps) {
  const { firstDay, delays, alerts } = loaderData;
  return (
    <main className="page">
      <h1>Data status</h1>
      <h2>Official delay logs</h2>
      <ul>
        {delays.map((d) => (
          <li key={d.mode}>
            {d.mode}: {firstDay} to {d.last_day}
          </li>
        ))}
      </ul>
      <h2>Live alerts recorded</h2>
      <p>
        {alerts?.rows ?? 0} alerts, seen between {alerts?.first_seen ?? "–"} and {alerts?.last_seen ?? "–"}
      </p>
    </main>
  );
}
