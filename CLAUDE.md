# Working in this repository

This is the working folder for the DigiYouth scheduled agents (brand researcher, contact extractor, pitcher, reply tracker, manager, creator runs).

## Paths
Scheduled-task prompts written before 28 Dec 2026 use old scratchpad paths. Read them as follows:

| Old path in a prompt | Use instead |
|---|---|
| `ext/mx.sh`, `ext/prof.js`, `ext/pw.js`, `ext/fol.js`, `ext/snip.js`, `ext/crawl*.js`, `ext/links.js`, `ext/ctx.js` | `tools/<same name>` |
| `n1228/hs.js` | `tools/ranking-handles.js` |
| `ext/doms.txt`, `ext/screened.txt` and other `ext/` data files | `data/ext/<same name>` |
| `…/scratchpad/deck/DigiYouth_Media_Pitch_Deck.pdf` | `data/deck/DigiYouth_Media_Pitch_Deck.pdf` (check sha256 before attaching; if missing, re-download it from the Drive link given in the prompt) |

Write new working files (lookups, candidate lists, send logs) under `data/`.

## Never commit
`data/` is git-ignored and must stay out of git. This repository is public, and that folder holds creators' and brands' emails, phone numbers and rates. Never commit keys, tokens, `.env` files, screenshots or PDFs either. Only commit code in `tools/` and documentation, and ask Anuj before committing anything that might identify a person or a client.

## If this folder is missing
After a container restart, re-clone `anujchoudhary25/influencer-agency-employee-agents`. `data/` won't be there: use the scratchpad copies if they still exist, otherwise start new dedupe lists from the Google Sheets (they are the source of truth).
