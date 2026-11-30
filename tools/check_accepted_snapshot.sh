#!/usr/bin/env bash
# Checks an accepted snapshot (00-project/accepted/<name>-vN) against its fingerprints and the live files.
#   tools/check_accepted_snapshot.sh 00-project/accepted/A1-C01-v1.0
#   tools/check_accepted_snapshot.sh 00-project/accepted/A1-C02-batch-a-v1.0
# - lessons/*.json must be byte-identical to the live lesson files (the live folder is found from the lesson ids).
# - tests/accepted_cases_*.json, if present, must equal the same entries in the live answer-test file.
# context/, records/ and validation/ are fingerprinted only: they record the state at acceptance and may differ later.
# A status file beside the snapshot (00-project/accepted/<name>.status.json, outside its fingerprints) may list
# live files and lessons intentionally revised since acceptance (pending review): they are reported as REVISED,
# not CHANGED (with "superseded_by" when a later snapshot accepted them), and everything else must still match.
set -euo pipefail
SNAP="${1:?snapshot folder}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/$SNAP"
echo "== snapshot fingerprints"; sha256sum -c --quiet SHA256SUMS && echo "OK"
python3 -I - "$ROOT" "$ROOT/$SNAP" <<'PY'
import json, os, sys
root = sys.argv[1]
status_file = sys.argv[2].rstrip('/') + '.status.json'
note = json.load(open(status_file)) if os.path.exists(status_file) else {}
revised = note.get('revised_live', {})
revised_lessons = tuple(note.get('revised_cases_for_lessons', []))
why = f"superseded by {note['superseded_by']}" if note.get('superseded_by') else 'pending review'
if note:
    print(f"== status file: {os.path.basename(status_file)}")
CHAPTERS = {"A1-C01": "levels/a1/02-pilots/ch01-meeting-someone-new",
            "A1-C02": "levels/a1/02-pilots/ch02-where-are-you-from"}
status = 0
files = sorted(f for f in os.listdir("lessons") if f.endswith(".json"))
chapters = {json.load(open("lessons/" + f))["id"][:6] for f in files}
if len(chapters) != 1 or not chapters <= CHAPTERS.keys():
    sys.exit(f"cannot place the lessons in one known chapter: {chapters}")
live = os.path.join(root, CHAPTERS[chapters.pop()])
print(f"== live files vs snapshot ({live}/data)")
for f in files:
    lp = os.path.join(live, "data", f)
    same = os.path.exists(lp) and open(lp, "rb").read() == open("lessons/" + f, "rb").read()
    if not same and f in revised:
        print(f"REVISED  {f}  ({why}: {revised[f][:90]})")
    else:
        print(("same     " if same else "CHANGED  ") + f); status |= not same
for f in sorted(os.listdir("tests")) if os.path.isdir("tests") else []:
    if not f.startswith("accepted_cases_"): continue
    snap = json.load(open("tests/" + f))
    lives = [json.load(open(os.path.join(live, "tests", t))) for t in os.listdir(os.path.join(live, "tests")) if t.startswith("answer_tests_")]
    merged = {k: v for d in lives for k, v in d.items()}
    changed = [k for k in snap if merged.get(k) != snap[k]]
    revised_keys = [k for k in changed if revised_lessons and k.startswith(revised_lessons)]
    changed = [k for k in changed if k not in revised_keys]
    print(f"== accepted answer cases ({f}): {len(snap)} entries, " + ("same" if not changed else f"CHANGED {changed}") + (f"; {len(revised_keys)} REVISED with their lessons ({why})" if revised_keys else ''))
    status |= bool(changed)
sys.exit(status)
PY
