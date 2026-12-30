# Third-Party Notices

Cloud9 Fan Challenge is an independent, fan-made project. It is not affiliated with, sponsored by,
or endorsed by Cloud9 or JetBrains. All game visuals, the Skyline mark, the logo and all sound
effects are original to this project and were created for it. No official Cloud9, Riot Games or
VALORANT artwork, logos, fonts, audio, player data or APIs are included.

The project builds on the open-source software listed below. Versions match `package.json` and the
committed lockfile. Each package remains under its own license and copyright; the full license text
ships with every installed package under `node_modules/<package>/`.

## Runtime dependencies

| Package | Version | License | Author / project |
| --- | --- | --- | --- |
| `next` | 15.5.31 | MIT | Vercel, Inc. |
| `react` | 19.1.10 | MIT | Meta Platforms, Inc. and affiliates |
| `react-dom` | 19.1.10 | MIT | Meta Platforms, Inc. and affiliates |
| `phaser` | 3.90.0 | MIT | Phaser Studio Inc. |
| `framer-motion` | 12.43.0 | MIT | Framer B.V. |
| `lucide-react` | 0.577.0 | ISC | Lucide Contributors |
| `@fontsource/chakra-petch` | 5.3.0 | OFL-1.1 (font) / MIT (package) | Chakra Petch typeface by Cadson Demak; Fontsource packaging |
| `@fontsource-variable/inter` | 5.3.0 | OFL-1.1 (font) / MIT (package) | Inter typeface by Rasmus Andersson; Fontsource packaging |

Font notes: Chakra Petch and Inter are bundled locally through Fontsource so the app makes no
third-party font requests at runtime. Both families are licensed under the SIL Open Font License
1.1, which permits bundling and redistribution with software.

## Development dependencies

| Package | Version | License | Notes |
| --- | --- | --- | --- |
| `typescript` | 5.9.3 | Apache-2.0 | Type checking |
| `vitest` | 4.1.11 | MIT | Unit test runner |
| `tailwindcss` | 3.4.19 | MIT | Utility CSS |
| `postcss` | 8.5.35 (resolved) | MIT | CSS pipeline |
| `autoprefixer` | 10.7.1 (resolved) | MIT | CSS vendor prefixes |
| `@types/node` | 24.19.5 (resolved) | MIT | Type definitions |
| `@types/react` | 19.3.4 (resolved) | MIT | Type definitions |
| `@types/react-dom` | 19.3.0 (resolved) | MIT | Type definitions |

Exact resolved versions of transitive dependencies are recorded in `package-lock.json`.

## Browser-only tooling used during verification (not shipped)

End-to-end checks were run with a locally installed Google Chrome driven by `puppeteer-core` and
`pngjs`. Those packages were installed in a scratch directory outside the app, are not project
dependencies, and no code from them is distributed with Cloud9 Fan Challenge. Chrome is used only
as a test browser.

If a JetBrains tool was used during development, its details are recorded in
[`docs/JETBRAINS.md`](docs/JETBRAINS.md); nothing from JetBrains is bundled with the app.

## Original assets created for this project

- The **Skyline mark**, app icon (`app/icon.svg`), wordmark and all interface artwork.
- All arena visuals, target rings, hazards, particles and HUD styling (drawn procedurally in Phaser
  and CSS).
- All sound effects, synthesized at runtime with the Web Audio API in `lib/sound.ts` (no audio files
  are bundled).
- The bundled leaderboard profiles in `lib/benchmarks.ts` (`NOVA_RUNE`, `KESTREL`, `ECHOFOX`,
  `VANTA`, `AURORA_9`, `DRIFT`, `PULSEWAVE`, `ORBITAL`) are fictional house benchmarks created for
  this project. They are not real players, and they are labeled as benchmarks in the app.

## Trademarks

Cloud9, JetBrains and all other product or company names mentioned in the documentation are the
property of their respective owners. They are referenced only to describe the fan-made hackathon
project and the tools used to build it.
