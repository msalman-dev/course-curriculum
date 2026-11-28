#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="$(cd "${1:?Pass the local repository path}" && pwd)"
cd "$REPO/server"
npm run content:validate -- "$ROOT/pilots/ch01"
npm run content:validate -- "$ROOT/pilots/ch02"
TS_NODE_PROJECT="$REPO/server/tsconfig.json" node -r ts-node/register/transpile-only "$ROOT/test-matcher-with-repo.cjs" "$ROOT"
