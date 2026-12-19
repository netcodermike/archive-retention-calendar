# Archive Retention Calendar

Forecast review dates from record dates and retention periods.

![Sample run from Archive Retention Calendar](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

Use [label, UTC calendar date in ISO format, days]. A review is due when its computed date is on or before the snapshot date.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `nextBatch`

List every file due on the next future retention date. Return null if none remain. JSON input supports UTF-8 with or without a byte order mark.
