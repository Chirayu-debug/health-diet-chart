# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project overview
- Small Flask web app that generates a 7‑day diet plan tailored to a selected medical condition and diet preference. Includes a parallel static (no-backend) demo.

Key commands
- Quick start (Windows):
  - Double‑click start_diet_planner.cmd, or run in PowerShell:
    ```powershell
    .\start_diet_planner.cmd
    ```
  - Open http://localhost:5000
- Manual run (Windows PowerShell):
  ```powershell
  py -m venv .venv
  .\.venv\Scripts\Activate.ps1
  pip install -r requirements.txt
  python app.py
  ```
- Manual run (bash-like shells):
  ```bash
  python3 -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt
  python app.py
  ```
- Share a public link (optional, Windows):
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\start_public.ps1
  ```
- Build/lint/tests: no build step; no linter or tests configured in this repo.

Architecture and structure
- Two usage modes
  1) Server‑rendered (Flask):
     - Entry: app.py
       - Loads curated data from data/diseases.json at startup
       - Core: generate_weekly_plan(disease_key, diet)
         - Filters disease “beneficial” items by diet (any/vegan/vegetarian/non_vegetarian)
         - Buckets options per meal (breakfast/lunch/snack/dinner); fills gaps with fallbacks
         - Uses itertools.cycle to round‑robin selections across 7 days
         - Produces week plan, “avoid” list, and an aggregated shopping list
       - Single route “/” with GET/POST
         - GET renders templates/index.html with disease list and diet options
         - POST validates input, computes plan, renders templates/plan.html
       - Jinja filter diet_label maps diet keys to labels
     - Templates/CSS
       - templates/base.html provides layout; templates/index.html (form) and templates/plan.html (table view)
       - static/style.css styles the Flask views
  2) Static client‑only demo:
     - index.html (no server required) includes:
       - data/data.js: defines FOODS (catalog) and DISEASE_RULES (prefer/avoid tag sets)
       - app.js: in‑browser planner
         - Merges selected diseases’ rule sets (prefer/avoid tags, notes)
         - Filters foods by diet, avoid tags, and free‑text exclusions
         - Heuristically scores and picks items to assemble breakfast/lunch/snack/dinner
       - styles.css styles the static demo
- Data model
  - data/diseases.json (server mode): per‑condition records with “beneficial” array (items may include diet[], meals[], sides[], note) and “avoid” array
  - data/data.js (static mode): FOODS catalog and DISEASE_RULES with prefer/avoid tag sets
- Scripts
  - start_diet_planner.cmd sets up a venv, installs Flask, starts the app, and opens the browser
  - start_public.ps1 optionally downloads cloudflared and exposes the local server via a temporary public URL

Notes
- Requirements: Flask==3.0.3. No database, migrations, or environment variables are needed.
- There is no formal test suite; running a single test is not applicable.
