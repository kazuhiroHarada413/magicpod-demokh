# e2e tests: contacts demo app

Three [e2e](https://e2e.com/docs) tests for the Android contacts demo app (`com.example.contactsdemo`).
The app under test is `app/contacts-demo-original.apk` (its save button is `save_button`).

| Test | What it checks |
|---|---|
| `adds a contact and shows its details` | An AI step (Claude Code) fills in the add form and saves. The list then shows the name, and the detail screen shows name, phone and email as typed |
| `deletes a contact from the detail screen` | Deleting a contact from its detail screen removes it, and the list shows the empty message |
| `filters the list by name search` | Searching `Han` leaves Hanako and hides Taro |

Each test starts from empty app data (`tests/fixtures.ts`).

## Run locally

Needs Node.js 24.8+ and a booted Android emulator. AI steps run on Claude Code with its own login (`claude auth login`), not an API key.

```bash
cd e2e/contactsdemo
npm ci
npx e2e telemetry disable
npx e2e run
```

## GitHub Actions

`.github/workflows/e2e-contactsdemo.yml` runs these tests on every push, on an Android 14 (API 34) emulator.

- The AI step replays the recording committed in `.e2e/cache/`, so CI uses no model, API key or Claude login. With `--strict-cache`, the run fails instead of calling a model when the recording no longer matches the app.
- When the app or the AI step changes, run the tests locally once (this records a new step in `.e2e/cache/`) and commit the cache.
- Usage data is off (`E2E_TELEMETRY_DISABLED=1`).
- Reports, traces and screenshots are saved as the `e2e-results` artifact of each run.
