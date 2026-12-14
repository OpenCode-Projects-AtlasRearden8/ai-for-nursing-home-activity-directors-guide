# STATUS

## What was built

**The Calm Calendar** is a free, local-first beginner manual and printable toolkit for nursing-home and assisted-living activity directors. It is education only and does not provide medical advice.

Delivered in this folder:

- `idea.md` — the quality-gate decision record with a concrete problem, audience, current workaround, alternatives, differentiator, and a `BUILD` verdict.
- Five complete Markdown guides in `docs/`:
  - `01-plan-a-month.md` — 4,550 words.
  - `02-ai-activity-ideas.md` — 3,620 words.
  - `03-budget-and-supplies.md` — 3,210 words.
  - `04-volunteers-families-inclusion.md` — 3,460 words.
  - `05-policy-and-safety-checklist.md` — 3,910 words.
- A static HTML site in `site/` with a home page, five generated guide pages in `site/docs/`, shared responsive styling, and print styling.
- Six printable pages in `site/printables/`:
  - Monthly activity calendar.
  - Weekly rhythm planner.
  - Activity supply list.
  - Supply budget worksheet.
  - Family newsletter planner.
  - No-medical-advice checklist.
- `scripts/build.mjs` — a dependency-free Markdown-to-HTML build for the guide pages.
- `scripts/serve.mjs` — a dependency-free local static server.
- `test/content.test.mjs` and `test/site.test.mjs` — offline Node test suites for the gate, license, README usage and resource links, word counts, local links, printables, unfinished markers, secrets, workflows, generated pages, and site assets.
- `README.md`, `LICENSE` (MIT), and this `STATUS.md`.

The site was generated with the build script, and the generated guide pages are included so the static site works immediately.

## Review pass improvements

This review pass added the missing printable pieces for the original goal:

- Added a printable **activity supply list** so the supply-planning workflow has a dedicated shopping page, not only a budget worksheet.
- Added a printable **family newsletter planner** so newsletter planning has a readable, privacy-aware, print-ready tool.
- Linked both new printables from the home page, the relevant guides, and the README.
- Added a standards-and-policy context section to the README and to the policy guide, naming CMS person-centered care and activities requirements, NCCAP standards, state requirements, and recreation-therapy scope as things to verify locally.
- Expanded the README with an at-a-glance table, quick-start paths, a guide-selection table, expected test/build output, accessibility and print notes, troubleshooting, and a fuller file map.
- Added an automated check that the README links to every guide and printable.
- Re-ran the build, tests, local server, and link checks.

## How to run it

No package installation is needed. The project uses only Node.js built-ins. Node.js 18 or newer is recommended.

```bash
npm test
npm run build
npm run serve
```

Open <http://localhost:8080> after `npm run serve`. Press `Ctrl+C` to stop the server.

To read the source directly, open any guide in `docs/`. To read the built site, open `site/index.html` or run the local server.

## Verification results

Verified in this workspace on December 14, 2026:

- `npm test` completed with **15 tests passed, 0 failed**.
- `npm run build` generated **5 guide pages** in `site/docs/`.
- The local server returned HTTP **200** for the home page, a guide page, the monthly calendar, the activity supply list, the family newsletter planner, the no-medical-advice checklist, and both stylesheets.
- All five guides exceed the 3,000-word minimum; the shortest is 3,210 words.
- All local Markdown and HTML links resolve to existing files.
- The README links to every guide and every printable page.
- All six printable pages exist, contain their expected planning tool, and include the scope reminder.
- The LICENSE copyright line is exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- The README contains a `## Usage` section with copy-paste commands and credits Asdale Dynamics, LLC.
- The generated guide pages are complete, have a main landmark, and include the policy reminder.
- No high-confidence secret patterns or unfinished markers were detected in published content.
- No email-like or phone-like personal contact data was detected in published content.
- No `.github/workflows` directory exists.
- The build and test suite run offline with no third-party dependencies.

## Known gaps

- The site is a static reading and printing experience. It does not include a PDF export, a live-reloading development server, or a search index.
- The printable pages are designed for standard letter paper and plain browser printing. The eight-column supply list is dense by design; if a printer clips it, use "fit to page" or print at a slightly reduced scale. Check a proof copy before a large print run.
- The manual is not a substitute for a clinical, legal, or regulatory review. Recreation-therapy scope, CMS and NCCAP context, and facility policy are discussed in the guides, but each facility must verify its own policy, forms, dietary rules, volunteer screening, and supervision requirements.
- The AI prompts are tool-neutral examples. They do not endorse a specific AI product, and they assume the user will follow facility policy and keep resident information out of public tools.
- Translation, large-print production beyond browser scaling, and formal accessibility auditing are not included. The site uses semantic HTML, skip links, focus styles, responsive layout, and print styles, but it has not been audited by an external accessibility specialist.
- The newsletter and volunteer materials are templates and examples. They must be adapted to the facility's approved contact information, privacy rules, photo consent process, and volunteer program.
- There is no database, analytics, tracking, account system, or network runtime. That is intentional for privacy and low maintenance.

## Scope reminder

Education only. Not medical advice. Activity ideas are general examples, not care plans. Check facility policy and the resident's care plan, and involve the appropriate licensed staff before using an activity with individual residents.

Copyright (c) 2026 Asdale Dynamics, LLC. Licensed under the MIT License.
