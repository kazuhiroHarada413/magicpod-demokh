"""Turn a Maestro JUnit report into a Markdown table for the GitHub Actions run summary.

Usage: python3 junit_summary.py <maestro-report.xml>
Prints Markdown to stdout. If the report is missing (for example, the emulator
did not start), it prints a short note instead of failing.
"""
import sys
import xml.etree.ElementTree as ET
from pathlib import Path


def cell(text):
    # Keep each value on one line and stop "|" from breaking the table.
    return " ".join(str(text).split()).replace("|", "\\|")


def main(path):
    report = Path(path)
    print("## Maestro test results\n")
    if not report.is_file():
        print("No report was written. The tests may not have started: see the log of the test step.")
        return

    cases = ET.parse(report).getroot().iter("testcase")
    rows, passed, total, seconds = [], 0, 0, 0.0
    for case in cases:
        total += 1
        time = float(case.get("time") or 0)
        seconds += time
        failure = case.find("failure")
        if failure is None:
            failure = case.find("error")
        if failure is None:
            passed += 1
            result, detail = "✅ Passed", ""
        else:
            result = "❌ Failed"
            detail = failure.text or failure.get("message") or ""
        rows.append(f"| {cell(case.get('name'))} | {result} | {time:.0f}s | {cell(detail)} |")

    print(f"**{passed}/{total} passed** in {seconds / 60:.1f} min\n")
    print("| Test | Result | Time | Failure |")
    print("|---|---|---|---|")
    print("\n".join(rows))
    if passed < total:
        print("\nScreenshots and logs of the failed steps are in the `maestro-results` artifact, under `maestro-debug/.maestro/tests/`.")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "maestro-report.xml")
