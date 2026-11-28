#!/usr/bin/env bash
# Copies the LanguaCinema web app's source at one commit into demo/vendor/languacinema-web, which the
# preview builds against (read-only: `git archive` doesn't change the app repo). Pinned because the
# app replaced the course player the preview uses with its new learning engine on 13 Nov 2026
# (fb710ab); 2fa540f is the last commit with the old player.
#
#   demo/tools/pin_app_web.sh [commit]        default: 2fa540f
set -euo pipefail
APP="${LANGUACINEMA_ROOT:-/home/mahmoud/Documents/In-Progress/LanguaCinema}"
COMMIT="${1:-2fa540f}"
DEST="$(cd "$(dirname "$0")/.." && pwd)/vendor/languacinema-web"
rm -rf "$DEST"
mkdir -p "$DEST"
git -C "$APP" archive "$COMMIT" web/src web/messages web/tailwind.config.mjs | tar -x -C "$DEST" --strip-components=1
# The shared learning package the web source imports (@languacinema/learning/…), at the same commit.
if git -C "$APP" cat-file -e "$COMMIT:packages/learning/package.json" 2>/dev/null; then
  mkdir -p "$DEST/packages"
  git -C "$APP" archive "$COMMIT" packages/learning/src packages/learning/package.json | tar -x -C "$DEST"
fi
git -C "$APP" log -1 --format='%H %ad %s' --date=short "$COMMIT" > "$DEST/PINNED_COMMIT"
echo "Pinned $(cat "$DEST/PINNED_COMMIT") → $DEST"
