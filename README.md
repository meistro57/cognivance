# Cognivance

Public research-progress dashboard. Investigates cognition through two independent
lenses — **properties** and **conditions** (framing attributed to Appalachian Hillbilly 43,
public handle) — to separate what holds as a stable property from what is a contingent
condition of environment or measurement. No consciousness claims, no arbitrary scoring.

**Live site:** https://meistro57.github.io/cognivance/

## Contents

- `site/index.html` — accessible, responsive dashboard (renders the JSON below).
- `site/milestones.json` — versioned public milestones data (schema v1).
- `scripts/validate.mjs` — deterministic, dependency-free validator.
- `scripts/publish.sh` — manual, validated publish helper.
- `.github/workflows/pages.yml` — deploys `site/` on push to `main` after validation.

## Publication model

This is a **milestone-driven snapshot**, not a live feed. Records are published only when
manually approved and committed. No autonomous export from private systems is configured,
and no private material (manuscripts, Drive documents, Discord channels, internal task IDs,
credentials) is placed in this repository.

To publish a new milestone: edit `site/milestones.json`, run
`node scripts/validate.mjs site/milestones.json`, review the diff, commit, and push to `main`.

## Honesty about evidence

All results to date are **simulation**, with no empirical validation and no independent
replication. The v0.4 correction refutes the v0.3 apparent-robustness claim; its final 8-check
result is a self-consistency report, **not** an independent reproduction.

v0.7 reports **four of eight frozen predictions failed**. The failures are published rather
than revised away. One predicted check — a finite-sample bound — was never computable because
every pair was infinitely distinguishable under a noiseless channel; it is recorded as
**uncomputed**, not as a measured failure. Infinite discriminability in that model is an
artefact of the noiseless assumption: adding realistic noise collapsed discriminability by
four orders of magnitude.

No consciousness claims are made anywhere in this project.
