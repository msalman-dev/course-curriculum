#!/usr/bin/env bash
# The gate for GitHub Actions (and any machine without the app repo): runs the app's content
# validator, the proposed-contract checker and the answer tests through the app's matcher on
#   - every chapter that has answer tests (the authored A1 chapters), and
#   - every chapter folder with a file changed since <base ref>, if one is given.
# Exits 1 if any of them has an error. Uses the live app when present, else the pinned validator.
#
#   tools/ci_validate.sh [<base ref>]
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LIVE=/home/mahmoud/Documents/In-Progress/LanguaCinema
APP="${LANGUACINEMA_APP:-$([ -d "$LIVE" ] && echo "$LIVE" || echo "$ROOT/demo/vendor/languacinema-validator")}"
cd "$ROOT"
dirs=$(for t in levels/*/02-pilots/*/tests/answer_tests_*.json; do dirname "$(dirname "$t")"; done)
if [ -n "${1:-}" ] && git rev-parse -q --verify "$1^{commit}" >/dev/null; then
  dirs="$dirs
$(git diff --name-only "$1" -- 'levels/*/02-pilots/*' | cut -d/ -f1-4)"
fi
status=0
for d in $(echo "$dirs" | sort -u); do
  [ -d "$d/data" ] || continue
  tests=$(ls "$d"/tests/answer_tests_*.json 2>/dev/null | head -1)
  echo "::group::$d"
  (cd "$APP/server" && TS_NODE_PROJECT="$APP/server/tsconfig.json" npx ts-node --transpile-only \
     "$ROOT/tools/validate_with_app.ts" "$ROOT/$d/data" ${tests:+--tests "$ROOT/$tests"})
  rc=$?
  echo "::endgroup::"
  if [ $rc -ne 0 ]; then echo "::error::$d has validator, contract or answer-test errors"; status=1; else echo "OK  $d"; fi
done
exit $status
