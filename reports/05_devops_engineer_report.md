# Health Diet Chart — Capstone Report (DevOps/Deployment Engineer)

Student: <Member Name>
Role: DevOps / Deployment Engineer
Department/College: <Your College>
Date: <DD MMM YYYY>

1. Abstract
This report details my contributions setting up local launch scripts, creating public demo links, and preparing the application for a permanent cloud deployment.

2. Responsibilities
- Local developer experience: single-click launcher script on Windows.
- Public demo access: automated tunnel link generation and desktop shortcut.
- Cloud deployment readiness: gunicorn server, PORT env handling, Render blueprint.

3. Implementation
- Windows Launchers
  - start_diet_planner.cmd: creates venv if missing, installs deps, starts Flask, opens browser.
  - Desktop shortcut for quick launch.
- Public Demo Link
  - start_public.ps1: runs Flask (if not running), downloads correct cloudflared binary, opens a trycloudflare URL, writes a Desktop .url file for easy sharing.
  - Switched to 127.0.0.1 to avoid IPv6 (::1) issues.
- Cloud Deployment
  - requirements.txt: added gunicorn.
  - Procfile: web: gunicorn app:app
  - app.py: reads PORT env; debug flag via FLASK_DEBUG.
  - render.yaml + runtime.txt for Python version pinning.

4. Testing
- Verified launcher on clean environment with fresh venv.
- Confirmed tunnel URL generation and reachability.
- Dry-run configuration for Render deployment.

5. Results
- One-click startup for local demo and quick public link generation.
- Repo ready for Render deploy with minimal configuration.

6. Individual Contribution Summary
- Authored/maintained start_diet_planner.cmd, start_public.ps1, render.yaml, Procfile, runtime.txt.
- Adjusted app.py for platform PORT and production server.

7. Challenges & Mitigation
- Temporary tunnel instability: documented as demo-only and recommended Render for permanence.
- Local path/permissions differences: used script-relative paths and minimized prompts.

8. Future Work
- GitHub Actions CI to lint/test on PRs.
- Automated Render deploys on main branch merges.

Appendix — Files
- start_diet_planner.cmd, start_public.ps1, requirements.txt, Procfile, render.yaml, runtime.txt, app.py
