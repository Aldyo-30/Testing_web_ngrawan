# K6 load tests

This folder contains simple k6 load test scripts for the application.

Requirements
- Install k6: on Windows use one of the methods below.

Install via Chocolatey (PowerShell as Admin):

```powershell
choco install k6
```

Or via Winget:

```powershell
winget install k6.k6
```

Or via Scoop:

```powershell
scoop install k6
```

Running tests

Set the `BASE_URL` env var to point to your local app (default: `http://localhost:8000`). Example PowerShell:

```powershell
$env:BASE_URL = 'http://localhost:8000'
k6 run k6/home_test.js

New scripts included in this folder:

- `k6/smoke_test.js` - quick sanity smoke test (1 VU, short duration)
- `k6/load_test.js` - gradual ramp load test (multiple stages)
- `k6/stress_test.js` - push beyond expected capacity to find breaking points
- `k6/spike_test.js` - sudden traffic spike and recovery

Run any file directly with:

```powershell
k6 run k6/smoke_test.js
k6 run k6/load_test.js
k6 run k6/stress_test.js
k6 run k6/spike_test.js
```

Or use the npm helpers added to `package.json`:

```powershell
npm run k6:smoke
npm run k6:load
npm run k6:stress
npm run k6:spike
```
```

Or run via npm script (if `k6` is available in PATH):

```powershell
npm run k6:test
```

Notes
- These are lightweight smoke/load checks. Increase `stages` and targets in `home_test.js` for heavier load.
- k6 will fail checks if responses are not 200; use the script to validate routes under load.
