# Pinned app content validator

A copy of the LanguaCinema app's content validator (`server/src/modules/course-content/`) and the two shared modules it imports (`packages/learning/src/shared/answerPattern.ts`, `contentLanguage.ts`), at the commit in `PINNED_COMMIT`.

It lets the preview build and the quick checks run without the app repo, for example in GitHub Actions. Locally, the tools still use the live app when it is present.

- **Re-pin after the app's validator or matcher changes:** `demo/tools/pin_app_validator.sh [commit]`, then `npm install` in `server/`.
- **Don't edit these files here.** They are the app's; change them in the app and re-pin.
- `packages/learning/package.json` is written by the pin script: it points the two subpaths at their TypeScript source instead of the app's built `dist/`.
