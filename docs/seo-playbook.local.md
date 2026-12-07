# SEO playbook: Kaiteki

This client's facts, overrides and open gaps against the agency playbook,
`docs/seo-playbook.md`. That file is a managed copy: don't edit it here. This one belongs to this
repo: edit it here, and the installer never overwrites it.

Precedence: the law and the client's written instructions come first, then this file and the
repo's own rule docs, then the playbook.

Last checked: 2026-12-07

## Client facts

| | |
|---|---|
| Site | kaiteki.my (non-www) |
| Languages | English at the root, 中文 at `/zh`, BM at `/ms` |
| Conversion | WhatsApp only. GA4 key event `whatsapp_click` (params `page_path`, `click_text`, `cta_position`) |
| Who stands behind the content | A Kaiteki doctor as author, and a second doctor as reviewer, from `content/data/doctors.ts` |
| Regulator and banned claims | Malaysian medical advertising: MAB 3/2023, MMC, PDPA. No before/after, no testimonials, no superlatives or outcome claims (`docs/02` §8) |
| AI training crawlers | Allowed: the live robots.txt on 2026-12-07 has only `*` plus the retrieval allow group. Cloudflare's managed block (`docs/03b` §T2) is no longer served. Who decided isn't recorded: record it here |
| Schedule file | `docs/content-schedule.md` |

## Where this repo's detailed rules live

- `docs/02-seo-guidelines-2026.md`: the full SEO/AEO/GEO reference, and the source of most of
  the playbook.
- `content/blog/AUTHORING.md`: the blog post contract. Enforced by `pnpm check:blog`.
- `docs/12` and `docs/14`: concern and treatment page specs. Enforced by
  `pnpm validate:concerns`.
- `docs/16`: cross-page sameness. Enforced by `pnpm check:sameness`.
- `pnpm check:cost`: checks the cost-factor copy.
- `lib/schema.ts`: the JSON-LD graph, and what it deliberately leaves out.
- `app/robots.ts`: the AI retrieval allowlist.

## Overrides

- **FAQs are visible only, with no `FAQPage` markup** (house rule: `AUTHORING.md` §1 and
  `lib/schema.ts`). This is stricter than the playbook, which allows mirrored markup.
  `docs/02` §9.6 and §5.9 still describe `FAQPage` as part of the graph: that is superseded by
  this rule.
- No `llms.txt`, consistent with the playbook.

## Open gaps against the playbook

Checked against `origin/main` on 2026-12-07.

- Confirm, outside the repo: the GA4 AI assistants channel group, Bing Webmaster Tools with
  IndexNow, and the monthly AI prompt log. `docs/02` §9.12 recommends all three, and nothing in
  the repo records them as done.
- Update `docs/02` §9.6 so it no longer lists `FAQPage` as part of the emitted graph, to match
  the house rule above.
