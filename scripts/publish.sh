#!/usr/bin/env bash
# Deterministic publish command for Cognivance public milestones.
# Usage: ./scripts/publish.sh "v0.5" "Title here" "YYYY-MM-DD"
# This validates the JSON and stages the site for a manual commit/push.
# It never autonomously publishes: you review the diff and push yourself.
set -euo pipefail

VERSION="${1:-}"
if [[ -z "$VERSION" ]]; then
  echo "usage: $0 <version> <title> <date YYYY-MM-DD>" >&2
  echo "example: $0 v0.5 'Memory-family experiment' 2026-12-05" >&2
  exit 2
fi
TITLE="${2:-}"
DATE="${3:-}"

echo "Validation first…"
node scripts/validate.mjs site/milestones.json
echo
echo "Manual steps after editing site/milestones.json:"
echo "  1. Add the new milestone to site/milestones.json (schema v1)."
echo "  2. Update \"last_updated\" to the publish timestamp."
echo "  3. Re-run: node scripts/validate.mjs site/milestones.json"
echo "  4. git add site/milestones.json && git commit && git push origin main"
echo "  5. GitHub Pages deploys automatically on push to main."
echo
echo "NOTE: this is a milestone-driven snapshot. No live export from private systems is configured."
