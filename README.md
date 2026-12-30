# Cloud9 Fan Challenge — Skyline Protocol

> **Three arenas. One skyline.** A fan-made, booth-ready esports mini-game where you test reaction
> speed, precision and composure in 30–40 second runs, get an instant coach's debrief, and climb a
> local leaderboard.

Built for the **Cloud9 × JetBrains: Sky's The Limit Hackathon 2026** — **Category 3: Event Mini Game**.

![Cloud9 Fan Challenge main menu](docs/screenshots/04-main-menu.png)

[Overview](#what-it-is) · [Game modes](#game-modes) · [Local Coach](#the-local-coach) · [Run locally](#running-it-locally) · [Architecture](#architecture) · [Verification](#testing--verification) · [JetBrains tool usage](#jetbrains-tool-usage) · [Booth playbook](#booth--event-playbook) · [Demo video](docs/DEMO_SCRIPT.md)

---

## What it is

Cloud9 Fan Challenge is a complete, single-page browser game built with **Next.js 15, React 19 and
Phaser 3** (not Phaser 4). It is designed for a hackathon booth or demo station where a visitor has
less than a minute and a half to spare:

1. **Onboard with a callsign** — one field, local only, no account and no network.
2. **Pick one of three genuinely different arenas** — Reaction Rush, Precision Strike or Survival
   Challenge — and play with a mouse, touch or number keys **1–9**.
3. **Read the Local Coach debrief** — a deterministic, on-device rule engine that grades the run from
   your real statistics and gives you a concrete next move. It is labeled honestly as **not AI**.
4. **Climb the local leaderboard** — best scores add up to **Skyline Points**, with eight clearly
   labeled house benchmarks to chase.

Everything a player creates lives in `localStorage` in their browser. There is no backend, no
telemetry, no sign-up and no runtime content from the network. All visuals, the Skyline mark, the
app icon and every sound effect were created for this project.

| At a glance | |
| --- | --- |
| **Event mode** | Category 3 — Event Mini Game |
| **Session loop** | 30–40 s runs · 90 s full visit including onboarding and debrief |
| **Modes** | 3 (speed · aim · composure) |
| **Inputs** | Mouse, touch, keyboard (**1–9** strike, **Esc/P** pause) |
| **Platform** | Any modern desktop or mobile browser; runs locally or static-hosted |
| **Privacy** | Local-first: no accounts, no network calls, no telemetry; export or erase your data |
| **Stack** | Next.js 15.5 · React 19.1 · TypeScript 5.9 · Phaser 3.90 · Tailwind CSS 3.4 · Framer Motion 12 · Lucide 0.577 · Vitest 4.1 |
| **License** | MIT — see [`LICENSE`](LICENSE) and [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) |

---

## Game modes

Three modes, one shared scoring language. The combo multiplier rises every few hits
(mode-specific step) by **+0.25×**, caps at **×4.00**, and each hit is multiplied by the combo value
*before* the hit lands. Misses and empty clicks cost points; in Survival they also cost lives.

| | **Reaction Rush** `RR-01` | **Precision Strike** `PS-02` | **Survival Challenge** `SC-03` |
| --- | --- | --- | --- |
| **Pitch** | Thirty seconds. Zero hesitation. | Small targets. Big rewards. | Three lives. Rising pressure. |
| **Difficulty** | Entry | Advanced | Expert |
| **Duration** | 30 seconds | 40 seconds | Until 3 lives are lost |
| **Combo step** | Every 5 hits | Every 5 hits | Every 4 hits |
| **What scores** | 100 base + speed bonus up to +120, × combo | Target-size base (280 → 120) + accuracy bonus up to +140 + bullseye +60, × combo | 130 base + speed bonus up to +100 + size bonus up to +40 + 12 per wave, × combo |
| **Specials** | Faster hits pay more (full bonus at 150 ms, none at 1200 ms) | Golden bonus discs score **2×**; a hit within 20% of the radius is a **bullseye** and counts as a perfect hit | Every 15 s the arena levels up (max wave 9). Red glitch hazards cost a life and 150 pts if clicked; letting one expire pays a dodge bonus (60 + 10 × wave) |
| **Miss / empty click** | −40 / −25 | −50 / −30 | −75 / −20 (expired target costs a life) |

![Reaction Rush gameplay](docs/screenshots/05-gameplay-reaction-rush.png)

| Precision Strike | Survival Challenge |
| --- | --- |
| ![Precision Strike gameplay](docs/screenshots/06-gameplay-precision-strike.png) | ![Survival Challenge gameplay](docs/screenshots/07-gameplay-survival-challenge.png) |

Every arena has a live HUD: timer (or lives + wave in Survival), score, combo multiplier and
progress, accuracy, and a pause button. The control strip at the bottom of the arena reminds players
of the inputs, and can be simplified from Settings by disabling key hints.

### Controls

| Action | Mouse / touch | Keyboard |
| --- | --- | --- |
| Strike a target | Click or tap the target (Precision rewards hits near the centre) | Press the number shown on a numbered target (`1`–`9`) |
| Pause / resume | Pause button in the HUD | `Esc` or `P` |
| Restart a run | **Restart** in the pause overlay (no page reload) | — |
| Quit to mode select | **Quit arena** in the pause overlay (the discarded run is not saved) | — |
| Auto-pause | Losing window focus or switching tabs pauses the run automatically | — |

- Inputs are locked one per target, so a target can never be scored twice.
- Hazard targets in Survival are never keyed — number keys only strike safe targets.
- **Countdown → run → results** is handled inside the arena; replaying resets score, combo, timers
  and lives without reloading the page.

---

## The Local Coach

Every completed run opens a **Performance Debrief**. The report is generated in the browser by
`lib/analytics.ts` (`local-deterministic-v1`), a deterministic rule engine — no LLM, no network, no
randomness. The same run data always produces the same report, and the UI says so.

- **Overall index** is a weighted blend of five metrics computed from real run data:
  | Metric | Weight | Source | Target |
  | --- | ---: | --- | --- |
  | Reaction | 0.22 | average reaction time (full marks at 220 ms, zero at 750 ms) | < 350 ms |
  | Accuracy | 0.26 | hits ÷ (hits + misses) | ≥ 85% |
  | Miss control | 0.16 | 100 − miss rate | ≤ 10% miss |
  | Combo | 0.20 | max combo relative to the mode's expected streak (20 / 12 / 24) | mode max |
  | Consistency | 0.16 | spread (standard deviation) of reaction samples | low variance |
- **Grades:** **S** ≥ 88 · **A** ≥ 78 · **B** ≥ 66 · **C** ≥ 52 · **D** below 52. Each metric also
  gets a verdict (Elite / Strong / Steady / Building).
- **Comparison:** the run is compared with the average of the **last three previous runs in the
  same mode**, and flagged as a baseline, a new personal best, or a dip. Other modes never leak into
  the comparison.
- **Output:** a headline summary, a radar-style skill view, per-metric bars with targets, and three
  ranked **Coach Recommendations** with a concrete drill for each. A **next goal** is attached to the
  scorecard (for example *"Lift accuracy to 87% before chasing a higher score"*).

| Precision Strike debrief — grade S | Survival Challenge debrief — grade A |
| --- | --- |
| ![Precision Strike debrief](docs/screenshots/09-results-coach-precision.png) | ![Survival Challenge debrief](docs/screenshots/10-results-coach-survival.png) |

---

## Leaderboard, Skyline Points and tiers

- **Skyline Points** = the sum of your **best score in each mode**. Every mode matters.
- The leaderboard has an **Overall** tab plus one tab per mode (ranked by best score in that mode),
  a podium, and a full table with accuracy, average reaction and games played.
- **Eight house benchmarks** ship with the app so a fresh browser has targets to chase. They are
  fictional, labeled *benchmark* in the UI, and their callsigns are reserved. They are not real
  players or external data.
- **Tiers** are based on Skyline Points: **ROOKIE** 0+ · **RISER** 12,000+ · **ACE** 28,000+ ·
  **LEGEND** 45,000+.
- The player's own row is highlighted and ranked (#1 of 9 on a fresh install when you beat every
  benchmark's total).

| Overall standings | Precision Strike tab |
| --- | --- |
| ![Overall leaderboard](docs/screenshots/11-leaderboard-overall.png) | ![Precision Strike leaderboard tab](docs/screenshots/12-leaderboard-precision.png) |

The benchmark ladder for booth challenges:

| Benchmark | Reaction Rush | Precision Strike | Survival Challenge | Skyline Points |
| --- | ---: | ---: | ---: | ---: |
| NOVA_RUNE | 18,420 | 11,950 | 26,300 | 56,670 |
| KESTREL | 16,900 | 10,800 | 23,100 | 50,800 |
| ECHOFOX | 15,200 | 12,400 | 19,800 | 47,400 |
| VANTA | 14,100 | 9,850 | 21,600 | 45,550 |
| AURORA_9 | 13,300 | 10,900 | 17,900 | 42,100 |
| DRIFT | 11,800 | 8,400 | 18,700 | 38,900 |
| PULSEWAVE | 10,500 | 7,900 | 15,600 | 34,000 |
| ORBITAL | 9,300 | 7,200 | 12,800 | 29,300 |

---

## Settings, local data and privacy

Everything the app stores sits under three `localStorage` keys:

| Key | Contents |
| --- | --- |
| `c9fc.v1.settings` | sound on/off, master volume, key hints, impact shake, reduced motion |
| `c9fc.v1.profile` | callsign and creation date |
| `c9fc.v1.runs` | completed runs attributed to a callsign |

**What you can do in the app**

- **Tune the arena feel** — sound effects on/off, master volume with a strike preview, numbered key
  hints on targets (1–9), impact shake, and **Reduced motion** (collapses interface animation and
  removes particles, scan lines and shake in the arena). A one-click *Reset preferences* restores
  defaults.
- **Rename your callsign** — validated (3–16 characters, starts with a letter or number; letters,
  numbers, `_` and `-` allowed; reserved names such as `admin`, `cloud9`, `jetbrains`, `skyline`,
  `guest` and the benchmark names are rejected). Renaming **migrates your saved runs** to the new
  callsign.
- **Export a JSON backup** — `cloud9-fan-challenge-backup-YYYY-MM-DD.json` with `app`,
  `schemaVersion`, `exportedAt`, `profile`, `runs` and `settings`.
- **Clear all local data** — behind a confirmation modal that spells out what will be erased; the
  app returns to onboarding and restores the default settings and house benchmarks.

**How storage stays trustworthy**

- `LocalLeaderboardRepository` (`lib/storage.ts`) validates everything it reads. Corrupt JSON,
  malformed runs, inflated scores, impossible reaction times and over-limit histories are dropped,
  clamped or discarded; sessions keep only a bounded run history.
- Storage access is wrapped so a blocked or full `localStorage` degrades to an in-memory session
  with a visible warning instead of a crash.
- Every write path is isolated behind the `LeaderboardRepository` interface and a `StorageLike`
  abstraction (`MemoryStorage` is used in tests), so a backend or cloud sync can be added later
  without touching the UI or the Phaser engine.
- No analytics, no cookies, no third-party requests at runtime. Fonts are bundled locally via
  Fontsource.

| Settings & local data | How to play (field guide) |
| --- | --- |
| ![Settings screen](docs/screenshots/13-settings.png) | ![How to play screen](docs/screenshots/14-how-to-play.png) |

The **How to play** screen is a single-page field guide covering controls, each mode, scoring,
combos, the Local Coach, the leaderboard and privacy — the same facts as this README, in the app.

---

## Running it locally

**Prerequisites:** Node.js 20+ (verified on Node 24) and npm. Built and tested on Windows 11 with
Chrome; the app itself is platform-independent.

```bash
npm install
npm run dev
# open http://localhost:3000
```

Production build:

```bash
npm run build
npm start          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run build` | Optimized production build (static prerender, first load JS of the app route ≈ 200 kB) |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` (app, engine, tests) |
| `npm test` | Vitest unit suite (40 tests) |
| `npm run test:watch` | Vitest watch mode |
| `npm run check` | `typecheck` → `test` → `build` |

No environment variables, API keys or external services are required. After the production build,
the app runs fully offline.

---

## Tech stack

| Layer | Choice | Version | Notes |
| --- | --- | --- | --- |
| Framework | [Next.js](https://nextjs.org/) (App Router) | 15.5.31 | Single client-rendered app shell, static-prerendered route |
| UI runtime | React / React DOM | 19.1.10 | State-driven screens; no router libraries |
| Language | TypeScript | 5.9.3 | Strict mode, path alias `@/*` |
| Game engine | [Phaser](https://phaser.io/) | **3.90.0** (not 4) | WebGL with Canvas fallback (`Phaser.AUTO`); isolated behind `game/createGame.ts` |
| Styling | Tailwind CSS + PostCSS + Autoprefixer | 3.4.19 | Custom ink/cyan palette, clip-path tags, grid & scanline backgrounds |
| Motion | Framer Motion | 12.43.0 | Screen transitions, staggered lists, respects reduced-motion setting |
| Icons | Lucide React | 0.577.0 | UI icons only; game art is drawn in Phaser |
| Fonts | Chakra Petch + Inter via Fontsource | 5.3.0 | Bundled locally (OFL-1.1), no Google Fonts request |
| Audio | Web Audio API (`lib/sound.ts`) | — | 16 original synthesized SFX; zero audio files |
| Tests | Vitest | 4.1.11 | Pure logic suites, Node environment (no jsdom needed) |

---

## Architecture

```
app/                      Next.js App Router entry (layout, metadata, page, globals.css, icon.svg)
components/
  AppShell.tsx            Root orchestrator: boot, navigation, onboarding, run saving, toasts
  Header.tsx / Footer.tsx Navigation (desktop header, mobile bottom nav) + fan-made disclaimer
  Onboarding.tsx          Two-step callsign onboarding modal
  game/GameHud.tsx        React HUD that mirrors arena state (timer/score/combo/accuracy/lives)
  screens/                MainMenu · ModeSelect · GameScreen · ResultsScreen · LeaderboardScreen
                          · SettingsScreen · GuideScreen
  ui/                     Button, Modal, Logo/SkylineMark, Background, ModeIcon, NicknameForm, Toasts
game/                     Phaser layer — never imported during server rendering
  createGame.ts           Phaser boot + PhaserController + GameBridge wiring (dynamic import)
  config/modes.ts         Mode definitions, colors, combo steps, lives/level constants
  scenes/                 BootScene (textures/orbs) · GameScene (arena rendering + input routing)
  systems/                BaseModeController (target lifecycle, input, scoring hooks)
                          · ReactionRushController · PrecisionStrikeController · SurvivalController
                          · RunTracker · GameBridge · createController
  objects/Target.ts       Target visual (ring, lifetime arc, numbered badge, hazard/bonus skins)
lib/                      Pure logic shared by engine, UI, tests and coach
  scoring.ts              Combo curve, per-mode hit formulas, penalties, RunResult builder
  analytics.ts            Local deterministic Coach (weights, grades, comparison, recommendations)
  storage.ts              LocalLeaderboardRepository, validation/sanitization, export/clear, MemoryStorage
  benchmarks.ts           Eight fictional house benchmark profiles (labeled, reserved)
  validation.ts           Callsign + run sanitization rules
  tiers.ts                ROOKIE → RISER → ACE → LEGEND thresholds
  settings.ts · format.ts · id.ts · sound.ts
types/                    Shared contracts for game, player, leaderboard, analysis and UI state
tests/                    40 Vitest specs: scoring (14) · validation (8) · analytics (7) · storage (11)
docs/                     Screenshots, demo-video script, booth playbook, JetBrains usage log
```

**Design boundaries**

- **React owns the shell; Phaser owns the arena.** `GameScreen` dynamically imports
  `game/createGame.ts`, mounts the Phaser canvas into a dedicated container, and talks to it only
  through `PhaserController` (`start`/`pause`/`resume`/`destroy`) and `GameBridge` callbacks
  (`HUD`, `complete`, `error`). The engine is destroyed on unmount/quit/restart.
- **One scoring source of truth.** All formulas live in `lib/scoring.ts` as pure functions. Phaser
  controllers call them for live scoring, and the coach and tests import the same functions.
- **Storage is a boundary, not a dependency.** The game never touches `localStorage` directly;
  `AppShell` orchestrates save/rename/export/clear through `LeaderboardRepository`. If a save is
  rejected or storage is unavailable, the run still produces a debrief and the player sees a clear
  toast.
- **The coach reads history *before* the run is stored** (`AppShell.handleRunComplete`), so the
  report compares the run against previous runs only — then the run is persisted and the
  leaderboard refreshed.
- **Renderer failures are surfaced.** A failed WebGL/framebuffer frame triggers the game's error
  callback or a window-level error listener, tearing the engine down and showing a retryable error
  state instead of a silently frozen arena.

### Scoring formulas (reference)

```
comboMultiplier(combo, mode) = min(4, 1 + floor(combo / step[mode]) * 0.25)
  step = { reaction: 5, precision: 5, survival: 4 }        // applied BEFORE the hit

Reaction Rush:  round((100 + round(clamp(1 - (ms - 150) / 1050) * 120)) * multiplier)
Precision:      round((round(280 - clamp((r - 24) / 56) * 160) * (bonus ? 2 : 1)
                       + round((1 - d / r) * 140) + (d <= 0.2r ? 60 : 0)) * multiplier)
Survival:       round((130 + round(clamp(1 - (ms - 150) / 1200) * 100)
                       + round(clamp((60 - r) / 30) * 40) + 12 * level) * multiplier)
Dodge bonus:    60 + 10 * level
```

Accuracy is `hits / (hits + misses)`; plain empty clicks apply a point penalty but are not counted
as misses. Unit tests pin every curve, penalty and edge case.

---

## Testing & verification

### Automated checks (all passing)

| Check | Result |
| --- | --- |
| `npm run typecheck` (`tsc --noEmit`, app + engine + tests) | clean |
| `npm test` (Vitest) | **40 / 40 passing** — scoring 14, validation 8, analytics 7, storage 11 |
| `npm run build` (Next.js production build) | clean, route `/` static, ≈ 200 kB first load JS |

The unit suites cover the scoring curves and penalties, combo math, run aggregation, callsign and
run validation/sanitization, and coach determinism, grades, comparisons and bounded guidance.
Repository tests cover benchmarks, profile lifecycle, idempotent saves, ranking, rename migration,
corrupt-storage recovery, export/clear and history limits.

### End-to-end verification in a real browser

The production build was exercised in **headless Google Chrome** driven by a scratch
`puppeteer-core` harness (not a project dependency). Gameplay was verified with an "eyes-on-screen"
bot: it screenshots the Phaser canvas, finds target rings by color/shape clustering, and clicks or
taps their centers — while explicitly skipping hazards and recent hit effects. The harness lives
outside the repository and is **not** part of the shipped app.

Verified on the production build:

- **Full journey** — fresh browser → onboarding (callsign) → mode select → countdown → run → results
  → replay and back to menu, with no page reloads.
- **All three modes played to completion** by the vision bot with real scores, accuracy and
  reaction stats recorded — for example Reaction Rush 25,942 pts; Precision Strike 91,533 pts at
  100% accuracy and 322 ms average reaction (Grade S, 93/100); Survival Challenge ended when
  three lives were lost and saved its partial run (4,319 pts, 82% accuracy, Grade A, 78/100).
  A deliberate no-input Survival run ended in 3.5 s with 3 misses and saved as a grade-D baseline.
- **Pause and lifecycle** — `Esc` pause freezes the timer and score, resume continues, `P` toggles,
  window `blur` auto-pauses, **Restart** resets score/timer inside the overlay without reloading,
  and **Quit arena** discards the run without writing to storage (verified: 0 stored runs).
- **Keyboard strikes** — pressing a numbered key strikes the matching target and updates the HUD.
- **Touch on a 390 × 844 @ 2× viewport** — real touch taps on detected targets scored (first tap
  +132, HUD 232 pts at 100% accuracy; the coords are converted from the 2× image to CSS pixels).
  No horizontal overflow on any screen.
- **Leaderboard** — overall plus all three mode tabs, correct active-tab state, benchmarks labeled.
- **Settings & data** — toggle switches persist to `c9fc.v1.settings`; volume slider updates; rename
  updates the stored profile, header and badge (run-history migration is covered by the repository
  tests); **Export JSON backup** downloaded `cloud9-fan-challenge-backup-2026-12-19.json` with
  `app`, `schemaVersion`, `exportedAt`, `profile`, `runs` (the completed run) and `settings`;
  **Clear local data** opened its confirmation, **Keep my data** left everything intact, and
  **Erase everything** removed all `localStorage` keys and reopened onboarding.
- **Diagnostics** — during a scripted pause/quit check, the earlier intermittent headless-GPU
  framebuffer error was caught by the error listener and surfaced as a retryable error screen
  instead of freezing the arena.

### Screenshot gallery

Screenshots in [`docs/screenshots/`](docs/screenshots) were captured from the production build at
1440 × 960 (desktop) and 390 × 844 @ 2× (mobile), with the bot playing live runs.

| | |
| --- | --- |
| ![Onboarding](docs/screenshots/01-onboarding.png) **Onboarding** — one callsign field | ![Onboarding ready](docs/screenshots/02-onboarding-ready.png) **Ready** — two-step onboarding |
| ![Mode select](docs/screenshots/03-mode-select.png) **Mode select** — three arenas | ![Pause overlay](docs/screenshots/08-pause-overlay.png) **Pause overlay** — resume, restart or quit |

| Mobile mode select | Mobile gameplay (touch) | Mobile leaderboard |
| --- | --- | --- |
| ![Mobile mode select](docs/screenshots/15-mobile-mode-select.png) | ![Mobile gameplay](docs/screenshots/16-mobile-gameplay.png) | ![Mobile leaderboard](docs/screenshots/17-mobile-leaderboard.png) |

---

## JetBrains tool usage

A JetBrains tool was used for genuine static analysis of this repository — not just listed as a
badge.

- **Tool:** **WebStorm 2026.3.1** (build `WS-263.8311.213`), downloaded from JetBrains' official
  download server, verified against the published SHA-256 checksum and run headlessly through its
  bundled `bin/inspect.bat` inspection command against the full project. It was extracted to a
  temporary folder; nothing from JetBrains is installed globally, bundled with the game or needed
  to run it.
- **Baseline:** WebStorm's `Project Default` profile reported **84 problems** across 17 inspection
  tools — including two vulnerable dependency advisories, unused exports and imports, dead CSS,
  obsolete HTML attributes, broken README anchors and spelling/grammar issues.
- **Fixed because of the inspection:** upgraded `next` 15.5.29 → **15.5.31** and `vitest`
  3.2.7 → **4.1.11** (the flagged safe versions, then re-tested and rebuilt), removed 19 unused
  symbols and 3 unused imports, replaced a deprecated React type, wired the controller's
  `destroy()` cleanup into scene shutdown, trimmed dead CSS and duplicate config entries, fixed
  README anchors and edited documentation wording. All 40 unit tests, `tsc --noEmit` and the
  production build pass afterward.
- **After fixes:** re-inspection dropped from 84 problems to **11**, then to **7** on the final
  run after the documentation updates; the 7 residual items are documented false positives
  (Phaser lifecycle hooks, CSS classes applied through JSX expressions and the generated
  `next-env.d.ts` from Next.js). No `ERROR`-level findings remain.

Full evidence — archive checksum, exact commands, before/after counts and every residual finding —
is in [`docs/JETBRAINS.md`](docs/JETBRAINS.md).

## Booth & event playbook

Running the game live at a hackathon booth, demo day or LAN? Two companion documents cover it:

- **[`docs/BOOTH_PLAYBOOK.md`](docs/BOOTH_PLAYBOOK.md)** — the event plan: why the game suits a
  booth, station hardware/software setup, the 90-second visitor loop with staff cues, reset and
  hand-off between visitors, the house-benchmark challenge ladder, talking points mapped to the
  hackathon's Category 3 criteria, accessibility notes, privacy handling, troubleshooting and a
  day-of runbook.
- **[`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md)** — how to record the 90-second demo video:
  recording setup (OBS or similar), a timed shot list, full voiceover draft, edit and thumbnail
  notes, and a final checklist.

**The short version**

- Setup: `npm run build && npm start`, open `http://localhost:3000` in a dedicated browser profile,
  press `F11`, volume ~60%, notifications and sleep off. Works offline.
- Visitor loop: enter a callsign → **CLAIM CALLSIGN** → **ENTER THE ARENA** → pick an arena → play
  one run → read the grade and one coach recommendation → check the leaderboard → offer a replay.
- Hand-off reset: **Settings → Clear local data → Erase everything** (export a JSON backup first if
  you want a record). The next visitor starts from onboarding.
- House challenge: beat **NOVA_RUNE** (56,670 Skyline Points) or one of the per-mode benchmark
  scores listed in the playbook.
- Known v1.0 limit: one active local profile per browser. Multi-visitor, multi-device leaderboards
  are not stored; the repository boundary is ready for a backend adapter.

---

## Originality, disclaimers and limitations

**Fan-made project.** Cloud9 Fan Challenge was created for the *Cloud9 × JetBrains: Sky's The Limit
Hackathon 2026*. It is **not affiliated with, sponsored by, or endorsed by Cloud9 or JetBrains**.
No official Cloud9, Riot Games or VALORANT logos, artwork, fonts, audio, player data, or APIs are
used. "Cloud9 Fan Challenge", the Skyline mark, the Skyline Protocol framing, the app icon and all
arena art and sound effects are original to this project. The footer and the How-to-play screen
repeat this disclaimer in the product.

**Honest limits**

- **Single-device, local-only data.** Runs and the profile live in one browser's `localStorage`;
  clearing site data erases them (export a backup first). The leaderboard does not sync across
  devices.
- **One local profile at a time.** Renaming moves the saved runs to the new callsign; separate
  profiles for many players are not supported in v1.0.
- **The Local Coach is a rule engine, not machine learning.** It is deterministic by design and is
  labeled as such everywhere it appears.
- **Benchmarks are fictional.** The eight house profiles are hand-authored targets created for this
  project and marked as benchmarks in the UI.
- **Web Audio only.** Sound is synthesized and unlocked by a user gesture; there are no music tracks
  or recorded voice lines.
- **English-only UI** and no gamepad support in v1.0.

---

## License and credits

- Code and original assets in this repository are released under the **MIT License** — see
  [`LICENSE`](LICENSE).
- Third-party software, fonts and their licenses are listed in
  [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
- Built with Next.js, React, Phaser 3, Tailwind CSS, Framer Motion, Lucide and Fontsource. Chakra
  Petch and Inter are bundled under the SIL Open Font License 1.1.

*Three arenas. One skyline. See you at the booth.*
