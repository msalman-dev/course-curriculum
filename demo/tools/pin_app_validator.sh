#!/usr/bin/env bash
# Copies the LanguaCinema app's content validator (and the two shared modules it needs) at one commit
# into demo/vendor/languacinema-validator, so the preview build and the quick checks can run where
# the app repo isn't available (GitHub Actions, a fresh clone). Read-only: `git archive` doesn't
# change the app repo. The layout mirrors the app (server/…, packages/learning/…), so the tools
# take this folder as LANGUACINEMA_ROOT / LANGUACINEMA_APP unchanged.
#
#   demo/tools/pin_app_validator.sh [commit]        default: the app's current HEAD
#
# After pinning, install its packages once: (cd demo/vendor/languacinema-validator/server && npm install)
set -euo pipefail
APP="${LANGUACINEMA_ROOT:-/home/mahmoud/Documents/In-Progress/LanguaCinema}"
COMMIT="$(git -C "$APP" rev-parse --short "${1:-HEAD}")"
DEST="$(cd "$(dirname "$0")/.." && pwd)/vendor/languacinema-validator"
CC=server/src/modules/course-content
rm -rf "$DEST/server/src" "$DEST/packages"
mkdir -p "$DEST"
git -C "$APP" archive "$COMMIT" \
  $CC/lcContent.validate.ts $CC/lcContent.types.ts $CC/answerPattern.ts $CC/contentLanguage.ts \
  $CC/lessonAudio.ts $CC/courseCast.ts server/tsconfig.json \
  packages/learning/src/shared/answerPattern.ts packages/learning/src/shared/contentLanguage.ts \
  | tar -x -C "$DEST"
# The app resolves @languacinema/learning/<subpath> to its built dist/ (CommonJS). The pin has no
# build step, so this package.json points the two subpaths the validator uses at their TypeScript
# source, which ts-node compiles. Nothing else in the package is copied.
cat > "$DEST/packages/learning/package.json" <<'JSON'
{
  "name": "@languacinema/learning",
  "version": "0.1.0-pinned",
  "private": true,
  "description": "Pinned subset of the app's shared learning package: the two modules the content validator imports (demo/tools/pin_app_validator.sh).",
  "exports": {
    "./answer-pattern": "./src/shared/answerPattern.ts",
    "./content-language": "./src/shared/contentLanguage.ts",
    "./package.json": "./package.json"
  }
}
JSON
git -C "$APP" log -1 --format='%H %ad %s' --date=short "$COMMIT" > "$DEST/PINNED_COMMIT"
echo "Pinned $(cat "$DEST/PINNED_COMMIT") → $DEST"
