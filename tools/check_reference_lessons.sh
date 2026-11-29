#!/usr/bin/env bash
# Checks the reference lessons (00-project/reference-lessons/<version>/): the app's content validator
# (read-only, from the app repo) with the proposed-contract checks and the answer regression tests,
# drift from the frozen copies, and the runtime checks in the built preview.
#   tools/check_reference_lessons.sh [v1.0]
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="${1:-v1.0}"
REF="$ROOT/00-project/reference-lessons/$VERSION"
APP="${LANGUACINEMA_APP:-/home/mahmoud/Documents/In-Progress/LanguaCinema}"
fail=0
declare -A DIRS=([A1-C01]=ch01-meeting-someone-new [A1-C02]=ch02-where-are-you-from)
for ch in A1-C01 A1-C02; do
  echo "== $ch: validator + answer tests"
  (cd "$APP/server" && TS_NODE_PROJECT="$PWD/tsconfig.json" npx ts-node --transpile-only "$ROOT/tools/validate_with_app.ts" \
     "$ROOT/levels/a1/02-pilots/${DIRS[$ch]}/data" --tests "$REF/answer_tests_$ch.json") > /tmp/ref-check.$$ 2>&1
  grep -E "lesson_01|answer tests run|Proposed screens and answer tests|^error  " /tmp/ref-check.$$
  grep -qE "lesson_01.json  \(0 errors" /tmp/ref-check.$$ && grep -q "Proposed screens and answer tests: clean" /tmp/ref-check.$$ || fail=1
done
rm -f /tmp/ref-check.$$
echo "== drift from the frozen $VERSION copies"
for id in A1-C01-L01 A1-C02-L01; do
  live=$(ls "$ROOT"/levels/a1/02-pilots/*/data/*.json | xargs grep -l "\"id\": \"$id\"" | head -1)
  if cmp -s "$live" "$REF/$id.json"; then echo "$id: matches $VERSION"; else echo "$id: CHANGED since $VERSION (fine if intended; freeze a new version)"; fi
done
echo "== runtime checks in the built preview"
node "$ROOT/demo/app/scripts/pilot_checks.mjs" | tail -1 || fail=1
exit $fail
