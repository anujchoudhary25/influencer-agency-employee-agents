# influencer-agency-employee-agents

Tools behind DigiYouth Media's AI "employees": scheduled Claude agents that research brands, pitch them, find creators and log everything to Google Sheets.

## docs/agents/

The prompt for each AI employee, its schedule and the shared rules: see [docs/agents/README.md](docs/agents/README.md). Private details (sheet IDs, contacts, client names) are replaced with `<PLACEHOLDERS>`.

## tools/

All browser scripts use Playwright with Chromium (`require('playwright')`).

| Script | What it does | Usage |
|---|---|---|
| `mx.sh` | Checks that a domain can receive mail (MX record present, not a null MX) before anything is emailed | `bash tools/mx.sh example.com` → `OK` / `NOMX` / `NULLMX` |
| `prof.js` | Looks up an Instagram creator's public Qoruz profile: followers, bio email, location, bio | `node tools/prof.js handle1 handle2 …` (one JSON line per handle) |
| `fol.js` | Quick follower-count and bio check on Qoruz | `node tools/fol.js handle…` |
| `pw.js` | Opens pages and prints every email address with the text just before it | `node tools/pw.js URL…` |
| `links.js` | Collects creator handles linked from Qoruz listing pages | `node tools/links.js URL…` |
| `ranking-handles.js` | Collects Instagram handles from ranking/list pages (Grynow, Scrumball, Modash…) | `node tools/ranking-handles.js URL…` |
| `crawl.js`, `crawl2.js`, `crawl3.js` | Crawl a brand's site (contact, about, press pages) for pitchable inboxes, filtering out support, sales and other non-pitchable addresses | `node tools/crawl3.js domain…` |
| `snip.js` | Prints the top of a page and the text around a given email | `node tools/snip.js "URL|email@"` |
| `ctx.js` | Prints the context around matches on a page | `node tools/ctx.js …` |

## Rules the agents follow
- Never guess an email: only use addresses shown on a public page or profile.
- MX-check every address before adding it and again before sending.
- Never quote prices or commit to terms.

## data/ (not committed)
Working data (creator and brand contacts, pitch logs, lookup results) lives in `data/`, which is git-ignored. This repository is public, and that data contains third parties' personal details.
