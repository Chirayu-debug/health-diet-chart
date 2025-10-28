# Health Diet Chart — Capstone Report (DevOps/Deployment Engineer)

Student: <Member Name>
Roll No: <Roll No>
Role: DevOps/Deployment Engineer
Department/College: <Your College>
Date: <DD MMM YYYY>

## 1) Project Summary
I implemented the one‑click Windows launchers, public demo link generation, and deployment readiness for a permanent URL. The app runs locally via a .cmd script and can be deployed on Render (gunicorn + PORT env).

<div style="page-break-after: always;"></div>

## 2) Team Work Summary (Brief)

| Member Name | Role                   | Brief Contribution                               |
|-------------|------------------------|--------------------------------------------------|
| <Name 1>    | Project Manager / Lead | Planning, scope, QA, repo/deploy readiness       |
| <Name 2>    | Backend Engineer       | Flask routes, plan algorithm, env/PORT, gunicorn |
| <Name 3>    | Data Curator           | diseases.json schema and Indian meals curation   |
| <Name 4>    | Frontend/UI Engineer   | Templates (Jinja2), CSS, UX                      |
| <Name 5>    | DevOps/Deployment Eng. | Windows launchers, public demo, Render blueprint |

<div style="page-break-after: always;"></div>

## 3) Table of Contents
- 1) Project Summary
- 2) Team Work Summary (Brief)
- 3) Table of Contents
- 4) Introduction
  - Objective of the Project
  - Key Features
  - Applications
- 5) Individual Work (Detailed) — DevOps/Deployment Engineer
  - Work Done in Detail
  - Challenges Faced
- 6) Conclusions and Future Work

<div style="page-break-after: always;"></div>

## 4) Introduction
### Objective of the Project
- Make running, sharing, and deploying the app as simple and reliable as possible.

### Key Features
- One‑click local launcher (venv bootstrap + browser open).
- Public demo link generation (Cloudflare Tunnel, auto desktop shortcut).
- Render deploy readiness (gunicorn, PORT env, blueprint).

### Applications
- Student demos, evaluator access without local setup, quick presentations.

<div style="page-break-after: always;"></div>

## 5) Individual Work (Detailed) — DevOps/Deployment Engineer
### Work Done in Detail
- Local developer experience
  - Authored start_diet_planner.cmd to bootstrap venv, upgrade pip, install deps, start Flask, and open the browser.
  - Created desktop shortcuts and made the script path‑portable using %~dp0.
- Public demo link automation
  - Implemented start_public.ps1 to ensure the app is running, fetch the correct cloudflared binary for CPU arch, and start a quick tunnel.
  - Wrote the discovered trycloudflare URL into a Desktop .url; added retries and switched origin to 127.0.0.1 to avoid IPv6 (::1) issues.
- Cloud deployment readiness
  - Added gunicorn, Procfile, runtime.txt, and render.yaml blueprint; standardized PORT env usage in app.
  - Verified Windows‑local and Linux host parity; documented Render steps.
- Diagnostics and resilience
  - Added logging to capture tunnel URL; handled DNS propagation flakiness with multiple attempts.
  - Provided fallback guidance if tunnels are rate‑limited; recommended Render for permanence.

### Challenges Faced
- Tunnel reliability and DNS propagation; added retries and guidance, recommended permanent hosting.
- Windows path/permissions variance; used script‑relative paths and minimized prompts.

<div style="page-break-after: always;"></div>

## 6) Conclusions and Future Work
### Conclusions
- One‑click local demo and straightforward cloud deploy enable easy evaluation.

### Future Work
- CI/CD to Render, secrets management, logging/metrics for production.

<div style="page-break-after: always;"></div>

## References
- Flask Documentation — https://flask.palletsprojects.com/
- Gunicorn Documentation — https://docs.gunicorn.org/
- Render (Deploy Python) — https://render.com/docs/deploy-python
- Cloudflare Tunnel — https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/
- Jinja2 Documentation — https://jinja.palletsprojects.com/
