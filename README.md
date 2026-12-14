# The Calm Calendar

**A beginner's field guide for nursing-home and assisted-living activity directors who plan big programs on small budgets.**

The Calm Calendar is a free, local-first manual and printable toolkit. It walks a solo or part-time activity director through a calm monthly planning rhythm, AI-assisted idea generation with privacy guardrails, supply budgeting, volunteer coordination, family newsletters, inclusive communication, and the policy checks that keep education separate from medical advice.

The guide is written for real life: a 48-bed community, a $150 monthly supply budget, a bare craft closet, too many competing priorities, and residents whose abilities and preferences are not interchangeable. It is warm, practical, and step by step. It is education only. Not medical advice. It does not diagnose, treat, prescribe, or replace your facility's policy, your care team, or licensed professionals.

## At a glance

| Item | Details |
| --- | --- |
| Format | Five Markdown guides plus a static HTML site |
| Audience | Solo or part-time activity directors and assistants |
| Setting | Nursing homes and assisted-living communities, roughly 40 to 120 beds |
| Printables | Six pages: calendars, weekly planner, supply list, budget worksheet, newsletter planner, safety checklist |
| Runtime | Node.js 18 or newer; no third-party packages |
| Tests | 15 automated tests that run offline |
| License | MIT, copyright Asdale Dynamics, LLC |

## Who this is for

- Solo activity directors in small nonprofit nursing homes and assisted-living communities.
- Part-time activity assistants who also cover volunteers, transportation, and family updates.
- New activity professionals who need a repeatable planning system instead of a pile of saved links.
- Administrators and family liaisons who want a shared, plain-English reference for activity planning.

## What you get

### Five complete guides

1. [Plan a Month Without Losing Your Mind](docs/01-plan-a-month.md) — constraints, a four-week rhythm, activity mix, inclusive design, a realistic sample month, and a weekly reset.
2. [AI-Assisted Activity Ideas Without the Headache](docs/02-ai-activity-ideas.md) — privacy-first prompts, human review, red flags in AI output, and workflows for newsletters, budgets, volunteers, and communication.
3. [Supply Budgets That Survive the Month](docs/03-budget-and-supplies.md) — cost per participant, a three-tier budget, shopping strategy, donations, inventory, receipts, and a worked $150 month.
4. [Volunteers, Families, and Inclusive Communication](docs/04-volunteers-families-inclusion.md) — volunteer roles and briefs, family newsletters, plain language, accessibility, boundaries, and difficult conversations.
5. [Policy, Safety, and the No-Medical-Advice Checklist](docs/05-policy-and-safety-checklist.md) — facility-policy verification, recreation-therapy scope, safe activity screening, incident response, and documentation.

Each guide is 3,000 words or longer. They are connected, but each one stands alone if you need help with a specific problem.

### Six printable tools

- [Monthly activity calendar](site/printables/monthly-calendar.html) — a blank month grid with prompts for anchors, cost, inclusion, and supplies.
- [Weekly rhythm planner](site/printables/weekly-rhythm.html) — morning, afternoon, and evening blocks with supplies, helpers, and an energy check.
- [Activity supply list](site/printables/activity-supply-list.html) — a closet-first shopping page with quantities, sources, cost estimates, and donation notes.
- [Supply budget worksheet](site/printables/supply-budget-worksheet.html) — planned purchases, donations, a budget summary, and a running total.
- [Family newsletter planner](site/printables/family-newsletter-planner.html) — confirmed dates, a program highlight, thank-yous, privacy checks, and approval.
- [No-medical-advice checklist](site/printables/no-medical-advice-checklist.html) — pre-flight checks, red-flag language, and a calm escalation script.

The static site lives in `site/`. The build script turns each Markdown guide into a styled HTML page in `site/docs/`, so the manual can be read in a browser or printed without a server. The home page is [site/index.html](site/index.html).

## Quick start

### If you have 20 minutes

1. Print the [monthly activity calendar](site/printables/monthly-calendar.html) and the [no-medical-advice checklist](site/printables/no-medical-advice-checklist.html).
2. Write down your supply budget, your confirmed spaces, and three activities residents already count on.
3. Read the first three sections of [Plan a Month Without Losing Your Mind](docs/01-plan-a-month.md).
4. Put three anchors on next week's calendar. Leave one open slot.

### If you are planning a full month

Read [Plan a Month Without Losing Your Mind](docs/01-plan-a-month.md), then [Supply Budgets That Survive the Month](docs/03-budget-and-supplies.md). Use the monthly calendar, supply list, and budget worksheet together. Before publishing, run the safety checklist.

### If you want to use AI

Read [AI-Assisted Activity Ideas Without the Headache](docs/02-ai-activity-ideas.md) before you open a chatbot. The short version: no resident names, room numbers, diagnoses, care-plan details, family contacts, photos, or staff schedules. Use generic descriptions and keep the human in the loop.

## Usage

No package installation is needed. The project uses only Node.js built-ins.

```bash
npm test
npm run build
npm run serve
```

`npm test` builds the site and runs the offline test suite. `npm run build` regenerates the five guide pages in `site/docs/`. `npm run serve` starts a local server at <http://localhost:8080>. Press `Ctrl+C` to stop it.

Expected results:

- `npm test` finishes with **15 tests passed, 0 failed**.
- `npm run build` prints **Built 5 guide pages.**
- `npm run serve` prints the local URL.

You can also open [site/index.html](site/index.html) directly in a browser without a server. The local server is useful when you want to check links the same way a browser would.

To use a different port:

```bash
PORT=8081 npm run serve
```

## How the pieces fit

| If you need to... | Start with... |
| --- | --- |
| Build or repair a monthly calendar | [Guide 1](docs/01-plan-a-month.md) and the [monthly calendar](site/printables/monthly-calendar.html) |
| Brainstorm low-cost activities safely | [Guide 2](docs/02-ai-activity-ideas.md) and the [safety checklist](site/printables/no-medical-advice-checklist.html) |
| Stretch the supply budget | [Guide 3](docs/03-budget-and-supplies.md), the [supply list](site/printables/activity-supply-list.html), and the [budget worksheet](site/printables/supply-budget-worksheet.html) |
| Brief volunteers or write a family update | [Guide 4](docs/04-volunteers-families-inclusion.md) and the [newsletter planner](site/printables/family-newsletter-planner.html) |
| Check policy, scope, or safety | [Guide 5](docs/05-policy-and-safety-checklist.md) and the [safety checklist](site/printables/no-medical-advice-checklist.html) |

## Standards and policy context

This manual is written to be verified against the documents that govern your building: your activity policy, care-plan process, dietary and food-safety rules, volunteer screening, photo consent, and incident reporting. It also reflects general person-centered activity practice and the scope boundary between general activity programming and recreation therapy.

Common reference points to ask about include the Centers for Medicare & Medicaid Services (CMS) requirements for person-centered care and activities, National Certification Council for Activity Professionals (NCCAP) standards, state licensure and activity-professional requirements, and the professional standards of the recreation therapists who work with your community. Your facility's own policy, care-plan process, and administrator's direction come first. This guide does not reproduce those standards and is not a clinical, legal, or regulatory review.

## Verification

The repository is designed to be checked locally:

```bash
npm test
```

The suite confirms:

- `idea.md` contains a concrete problem, audience, current workaround, alternatives, and a BUILD verdict.
- The LICENSE copyright line is exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- The README includes usage commands and credits Asdale Dynamics, LLC.
- The README links to every guide and printable page.
- At least four guides contain 3,000 or more words each; all five currently exceed that minimum.
- Every local Markdown and HTML link resolves to a file that exists.
- All six printable pages exist and include their expected planning tool.
- The generated guide pages are complete and readable.
- No high-confidence secret patterns or unfinished markers appear in the published content.
- No email-like or phone-like personal contact data appears in the published content.
- No GitHub Actions workflow files are present.

The build and test suite run offline with no third-party dependencies.

## Accessibility and print

The site uses semantic HTML, a skip link, visible focus styles, responsive layout, large body text, high-contrast colors, and print-specific CSS. The printables are designed for standard letter paper. Before a large print run, print one proof copy and check your browser's margins, headers, and scaling. If your printer cuts off the calendar grid, choose "fit to page" or reduce the scale slightly. If color is unavailable, the pages still work in black and white.

The manual recommends 18-point or larger type for resident-facing materials, plain language, high contrast, captions, written copies, and a quiet alternative for every activity. Those are general accessibility practices, not a substitute for an accessibility audit or your facility's own standards.

## Scope and safety

This manual is **education only**. It is not medical, nursing, dietary, legal, financial, or insurance advice. Activity ideas in this guide are general examples, not care plans. Before using any idea, check your facility's policy and review it with the appropriate licensed staff, such as the director of nursing, recreation therapist, occupational or physical therapist, dietitian, social worker, or administrator. When a resident's needs are individual, the care plan and the clinical team lead.

The AI guidance follows one rule: **no resident information goes into a public AI tool.** Do not paste names, room numbers, diagnoses, medications, care-plan details, family contact information, staff schedules, photos, or anything else that could identify a resident. Use generic descriptions, then apply your own professional judgment and facility policy. Check facility policy before using any AI tool at work.

## Troubleshooting

- **Port 8080 is already in use.** Run `PORT=8081 npm run serve` and open <http://localhost:8081>.
- **`node` or `npm` is not found.** Install Node.js 18 or newer, then reopen the terminal.
- **A link check fails.** Run `npm run build` first, then `npm test`. Generated guide pages live in `site/docs/`; links from the home page point there.
- **A printable page is clipped.** Use your browser's print preview, choose letter paper, enable "fit to page," and set margins to the printer's recommended value.
- **You want to read without a server.** Open [site/index.html](site/index.html) directly, or read the Markdown files in `docs/`.

## File map

```text
.
├── idea.md                  Quality-gate decision record
├── README.md                This file
├── LICENSE                  MIT license
├── STATUS.md                Build and verification notes
├── package.json             Local scripts, no dependencies
├── docs/                    Five full Markdown guides
├── site/                    Static HTML site, styles, and six printables
├── scripts/                 Build and local server scripts
└── test/                    Offline automated tests
```

## Credit and license

Built and maintained by **Asdale Dynamics, LLC** (Indiana). The guide is released under the [MIT License](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.
