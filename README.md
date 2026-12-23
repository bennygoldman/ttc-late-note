# TTC Late Note

Did the TTC make you late again? Get a note.

Tell us when and where your trip went wrong. We'll find the delay
and write a formal apology from the TTC to whoever you kept
waiting.

Live at https://latenote.to.

_A parody. Not affiliated with the Toronto Transit Commission._

Built with React Router on Cloudflare Workers, with a D1 database.

## Data

- **Official delay logs** from [Toronto Open Data](https://open.toronto.ca/dataset/ttc-subway-delay-data/), checked hourly. The City publishes them 1–2 months late.
- **[TTC live alerts](https://www.ttc.ca/service-alerts)**, saved every 5 minutes to cover the gap.

`/status` shows what's been collected. `/health` returns a 503 if collection breaks.

## Running locally

Requires Node 22.22+.

```sh
npm install
npm run db:migrate
npm run dev
```

The local database starts empty. With the dev server running, fill it with:

```sh
curl "localhost:5173/cdn-cgi/handler/scheduled?cron=*/5+*+*+*+*"   # current alerts
curl "localhost:5173/cdn-cgi/handler/scheduled?cron=17+*+*+*+*"    # next 4 days of logs, from January 2025
```

## Deploying

Merge to `main`. To deploy another branch, use Actions → CI → Run workflow.

Pull requests get a preview site. Previews use the production database.
