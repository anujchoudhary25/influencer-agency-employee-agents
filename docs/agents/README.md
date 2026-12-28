# The agent team

Each "employee" is a scheduled Claude task. Every task runs in the same Claude Code session, reads a shared playbook (a Google Doc), and logs its work to Google Sheets. All emails go out from the agency's Gmail.

| # | Agent | When (IST) | Prompt |
|---|---|---|---|
| 1 | Brand Researcher | 08:47 daily | [01-brand-researcher.md](01-brand-researcher.md) |
| 2 | Contact Extractor | 10:23 daily | [02-contact-extractor.md](02-contact-extractor.md) |
| C1 | Creator run 1 (find, pitch, follow up, replies) | 11:11 daily | [06-creator-runs.md](06-creator-runs.md) |
| 3 | Outreach Pitcher | 11:52 Mon–Sat | [03-outreach-pitcher.md](03-outreach-pitcher.md) |
| C2 | Creator run 2 (niche pitches, replies) | 15:47 daily | [06-creator-runs.md](06-creator-runs.md) |
| 4 | Reply Tracker | 18:36 daily | [04-reply-tracker.md](04-reply-tracker.md) |
| 5 | Manager (reply care, audit, evening report) | 19:09 daily | [05-manager.md](05-manager.md) |
| IG | Instagram assistant (runs locally on the owner's Mac) | 20:41 daily | [07-instagram-assistant.md](07-instagram-assistant.md) |

These are templates: sheet IDs, doc IDs, contact details, client names and proof points have been replaced with `<PLACEHOLDERS>`.

## Rules every agent follows
- Never guess an email. Only use addresses visible on a public page or profile.
- MX-check every address (`tools/mx.sh`, which also catches null MX) before adding it and again before sending.
- Never quote prices or commit to terms or dates. Flag the owner when a contact needs them personally.
- Every cold email carries an opt-out line: "If this isn't relevant, reply 'no thanks' and I won't email again."
- Send one email at a time, 20–45 seconds apart. Stop if bounces exceed 5% or Gmail shows a sending warning.
- Never pitch these inboxes: care, support, help, cs, crm, customercare, wecare, order, shop, ecom, affiliate, franchise, bulk, gifting, export, vendor, careers/hr, tender, investor, grievance, legal, privacy, sales, enquiry/queries, feedback, admin.
- Respect a Do Not Contact list and a pause switch: when the owner says pause, every task is disabled until they say resume.
