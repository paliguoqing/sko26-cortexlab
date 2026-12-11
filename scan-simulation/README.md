# Cortex CLI scan simulation fixtures

**Everything in this folder is FAKE test data.** It exists only to trigger
findings in `cortexcli code scan` (see `.github/workflows/cortex_scan.yml`).

- `secrets/`  - randomly generated values in the formats of real credentials
  (AWS, GitHub, Google, npm, RSA private key,
  DB connection strings). None of them is valid anywhere.
- `license/`  - dependency manifests that pull in copyleft / restrictive
  licensed packages (GPL-2.0, GPL-3.0, AGPL-3.0, LGPL, commercial).

Delete this folder after the demo.
