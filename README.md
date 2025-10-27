# Health Diet Chart

A Flask web app that generates a 7‑day diet plan tailored to medical conditions with vegan/vegetarian/non‑vegetarian options. It lists helpful foods, foods to avoid, and a shopping list.

## Features
- Disease-aware meal suggestions (diabetes, hypertension, PCOS, GERD, CKD, celiac, IBS, gout, NAFLD, migraine, osteoporosis, slip disc, weak bones, thyroid, cancer support, etc.)
- Diet preferences: vegan, vegetarian, non-vegetarian, or any
- 7-day plan with breakfast/lunch/snack/dinner
- Shopping list and avoid list

## Project structure
- `app.py` — Flask app
- `templates/` — HTML templates
- `static/` — CSS
- `data/diseases.json` — Curated recommendations per condition
- `start_diet_planner.cmd` — Windows launcher (creates venv, runs server, opens browser)
- `start_public.ps1` — Optional: starts a Cloudflare tunnel and gives a public URL

## Local setup (Windows PowerShell)
```powershell
cd C:\Users\chira\diet-planner
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```
Open http://localhost:5000

Or double-click `start_diet_planner.cmd`.

## Public link (shareable)
Optional: run the helper that downloads `cloudflared` and creates a public URL.
```powershell
powershell -ExecutionPolicy Bypass -File .\start_public.ps1
```
This creates a desktop shortcut `Health Diet Chart Public.url` that points to your temporary public URL.

## GitHub
Initialize and push (first time):
```powershell
# In the project folder
git -c init.defaultBranch=main init
git add .
# Commit intentionally left for you to run:
# git commit -m "Initial commit: Health Diet Chart"
# Create a repo on GitHub named health-diet-chart, then:
# git remote add origin https://github.com/<YOUR_USERNAME>/health-diet-chart.git
# git push -u origin main
```
