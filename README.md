# The Calm Calendar

**A beginner's field guide for nursing-home and assisted-living activity directors who plan big programs on small budgets.**

The Calm Calendar is a free, local-first manual and printable toolkit. It walks a solo or part-time activity director through a calm monthly planning rhythm, AI-assisted idea generation with privacy guardrails, supply budgeting, volunteer coordination, family newsletters, inclusive communication, and the policy checks that keep education separate from medical advice.

The guide is written for real life: a 48-bed community, a $150 monthly supply budget, a bare craft closet, too many competing priorities, and residents whose abilities and preferences are not interchangeable. It is warm, practical, and step by step. It is education only. Not medical advice. It does not diagnose, treat, prescribe, or replace your facility's policy, your care team, or licensed professionals.

## Who this is for

- Solo activity directors in small nonprofit nursing homes and assisted-living communities.
- Part-time activity assistants who also cover volunteers, transportation, and family updates.
- New activity professionals who need a repeatable planning system instead of a pile of saved links.
- Administrators and family liaisons who want a shared, plain-English reference for activity planning.

## What is inside

Five complete Markdown guides:

1. [Plan a Month Without Losing Your Mind](docs/01-plan-a-month.md) — constraints, four-week rhythm, activity mix, inclusive design, and a realistic sample month.
2. [AI-Assisted Activity Ideas Without the Headache](docs/02-ai-activity-ideas.md) — safe prompts, privacy rules, human review, and red flags in AI output.
3. [Supply Budgets That Survive the Month](docs/03-budget-and-supplies.md) — cost per participant, three-tier budgets, shopping strategy, donations, inventory, and a worked monthly example.
4. [Volunteers, Families, and Inclusive Communication](docs/04-volunteers-families-inclusion.md) — volunteer roles and briefs, family newsletters, plain language, accessibility, and boundaries.
5. [Policy, Safety, and the No-Medical-Advice Checklist](docs/05-policy-and-safety-checklist.md) — facility-policy verification, recreation-therapy scope, safe activity screening, incident response, and documentation.

Four printable pages:

- [Monthly activity calendar](site/printables/monthly-calendar.html) — a blank month grid with planning prompts.
- [Weekly rhythm planner](site/printables/weekly-rhythm.html) — morning, afternoon, and evening blocks with an energy check.
- [Supply budget worksheet](site/printables/supply-budget-worksheet.html) — planned purchases, donations, and a running total.
- [No-medical-advice checklist](site/printables/no-medical-advice-checklist.html) — pre-flight checks, red flags, and an escalation script.

The static site is in `site/`. The build script turns each Markdown guide into a styled HTML page in `site/docs/`, so the manual can be read in a browser or printed without a server.

## Usage

No package installation is needed. The project uses only Node.js built-ins.

```bash
npm test
npm run build
npm run serve
```

Then open <http://localhost:8080> in a browser. To stop the server, press `Ctrl+C`.

Run the tests first if you want to confirm everything is intact. `npm test` builds the HTML pages, checks every local link, verifies the word counts and license line, scans for secrets and unfinished markers, and checks the printable pages. The test suite runs offline.

If you prefer to read the source without building, open any file in [`docs/`](docs/01-plan-a-month.md). The Markdown guides contain the full manual.

## How the site is built

- Source guides live in `docs/` as Markdown.
- `node scripts/build.mjs` converts the guides into `site/docs/*.html`.
- The home page and printables in `site/` are hand-written, dependency-free HTML.
- `node scripts/serve.mjs` serves `site/` at `http://localhost:8080`.
- There is no database, no analytics, no tracking, and no network call at runtime.

## Verification

The repository is designed to be checked locally:

```bash
npm test
```

The suite confirms:

- `idea.md` contains a concrete problem, audience, current workaround, alternatives, and a BUILD verdict.
- The LICENSE copyright line is exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- The README includes usage commands and credits Asdale Dynamics, LLC.
- At least four guides contain 3,000 or more words each.
- Every local Markdown and HTML link resolves to a file that exists.
- The printable calendar, weekly planner, supply worksheet, and checklist exist.
- No high-confidence secret patterns or unfinished markers appear in the published content.

The content was checked for consistency with person-centered activity practice and the scope boundaries described in recreation-therapy guidance. It is not a clinical, legal, or regulatory review. Each facility must verify its own policy, forms, dietary rules, and supervision requirements.

## Scope and safety

This manual is **education only**. It is not medical, nursing, dietary, legal, financial, or insurance advice. Activity ideas in this guide are general examples, not care plans. Before using any idea, check your facility's policy and review it with the appropriate licensed staff, such as the director of nursing, recreation therapist, occupational or physical therapist, dietitian, social worker, or administrator. When a resident's needs are individual, the care plan and the clinical team lead.

The AI guidance follows one rule: **no resident information goes into a public AI tool.** Do not paste names, room numbers, diagnoses, medications, care-plan details, family contact information, staff schedules, photos, or anything else that could identify a resident. Use generic descriptions, then apply your own professional judgment and facility policy.

## File map

```text
.
├── idea.md                  Quality-gate decision record
├── README.md                This file
├── LICENSE                  MIT license
├── STATUS.md                Build and verification notes
├── package.json             Local scripts, no dependencies
├── docs/                    Full Markdown guides
├── site/                    Static HTML site and printables
├── scripts/                 Build and local server scripts
└── test/                    Offline automated tests
```

## Credit and license

Built and maintained by **Asdale Dynamics, LLC** (Indiana). The guide is released under the [MIT License](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.
