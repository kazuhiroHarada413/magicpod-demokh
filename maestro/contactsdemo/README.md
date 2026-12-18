# Maestro tests: contacts demo app

Three Maestro tests for the Android contacts demo app (`com.example.contactsdemo`).

| Test | What it checks |
|---|---|
| `flows/01_add_and_view_contact.yaml` | A saved contact shows in the list, and the detail screen shows name, phone and email as typed |
| `flows/02_search_by_name.yaml` | Searching by name leaves only the matching contact, and clearing the search brings all back |
| `flows/03_delete_contact.yaml` | Deleting a contact removes only that one, and deleting the last one shows the empty message |

`subflows/add_contact.yaml` adds one contact from the list screen. All three tests use it.
The app under test is `apk/contacts-demo-changed.apk` (its save button is `register_button`).

## Run locally

Start an Android emulator, then:

```bash
adb install -r maestro/contactsdemo/apk/contacts-demo-changed.apk
maestro test maestro/contactsdemo/flows/
```

## GitHub Actions

`.github/workflows/maestro-contactsdemo.yml` runs these tests on an Android 14 (API 34) emulator.
It no longer runs on push (the e2e tests in `e2e/contactsdemo/` run instead). Start it by hand from the Actions tab (Run workflow).
To see the results of a run:

- **Summary page of the run**: a table of each test with its result, time and failure message (made by `scripts/junit_summary.py`).
- **`maestro-results` artifact** (bottom of the Summary page): the JUnit report `maestro-report.xml`, and the screenshots and logs of each test under `maestro-debug/.maestro/tests/`.
