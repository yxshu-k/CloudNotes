# Cloud-based notes storage

Small static frontend for a cloud-based notes app. This repository contains the minimal client files to run the app locally for development or testing.

Included files
- `index.html` — main HTML page
- `scrpt.js` — frontend JavaScript (note filename as in repo)
- `package.json` — project metadata / scripts

Run locally

Option 1 — open in default browser (quick):

```powershell
start index.html
```

Option 2 — use Python simple HTTP server (cross-platform):

```powershell
# from repository root
python -m http.server 3000
# then open http://localhost:3000
```

Option 3 — use a Node static server (if Node is installed):

```powershell
npm install -g serve
serve -s .
# then open the URL shown (usually http://localhost:5000)
```

Notes
- If the app expects a backend or cloud services, configure them separately — this repo contains only the frontend files.
- If `scripts` in `package.json` provide a `start` script, you can run `npm install` then `npm start`.

Contributing
- Open an issue or create a PR with improvements.
