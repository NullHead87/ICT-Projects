# Verification notes

These checks apply to the adapted portfolio examples. Both web applications run locally after dependency installation. They use no hosted database, third-party data API or login service.

| Sample | What was exercised | Result |
| --- | --- | --- |
| Fuel Tracker | npm ci, ESLint, Vite production build, Chromium at 390 and 1280 px | Passed. Vite reports a JavaScript chunk over 500 kB before compression. |
| Fuel Tracker | Demo entry, two cars, zero baseline, lower odometer rejection, reload, consumption, removal, exit | Passed. See the [worked example](Frontend-Development/Portfolio/Fuel-Tracker/README.md). |
| Todo API | Node.js on loopback, browser create, complete, reload and delete at both widths | Passed |
| Todo API | Empty and oversized text, missing records, simulated unavailable server | Passed. The form retains text when saving fails. |
| Python | Run benchmark, compare lookups by record ID and check repeated deletion | Passed |
| Bash | Sample rows, missing argument and missing input file | Passed |
| PowerShell | PowerShell 7.4 on Linux with synthetic Get-LocalUser output, CSV export and overwrite protection | Passed with a test double. Native Windows account enumeration remains unverified. |

Use the per-project instructions for local runs. Do not enter real personal data. These are development samples with no production availability guarantee.

## Additional automation exercises

The directory counter and integer operations were run with Bash. The arithmetic example was also checked for invalid input rejection. The PowerShell extension summary and account-name preview were run on Linux with PowerShell 7.4 using local files and synthetic names, including a duplicate suggestion.
