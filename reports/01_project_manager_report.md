# Health Diet Chart — Capstone Report (Project Manager / Team Lead)

Student: <Member Name>
Role: Project Manager / Team Lead
Department/College: <Your College>
Date: <DD MMM YYYY>

1. Abstract
Health Diet Chart is a Flask-based web application that generates 7-day meal plans tailored to medical conditions with diet preferences (vegan, vegetarian, non‑vegetarian). It recommends foods to include, lists foods to avoid, and compiles a shopping list. This report documents the project goals, scope, architecture, implementation, testing, deployment, and my individual contributions as PM/Lead.

2. Problem Statement and Objectives
- Problem: Patients and caregivers struggle to select suitable meals for common conditions (e.g., diabetes, hypertension) and dietary choices.
- Objective: Provide an intuitive website to generate a weekly plan with safe, regionally familiar foods and avoid lists.
- Scope: Non-diagnostic; informational assistance only.

3. System Overview
- Stack: Python (Flask), Jinja2 templates, JSON data store, CSS styling.
- Key features: disease selection, diet preference, 7-day meal matrix, avoid list, shopping list.
- Repository: https://github.com/Chirayu-debug/health-diet-chart
- Deployment (stable): Render (gunicorn). Public tunnel used only for demos.

4. Architecture
- App layer: Flask routes render forms and the generated plan.
- Data layer: data/diseases.json stores curated meals per disease with diet tags and meal types.
- UI: Jinja2 templates (templates/*.html) + static/style.css.
- Launchers: start_diet_planner.cmd (local), start_public.ps1 (temporary public link via Cloudflare Tunnel).

5. Implementation Summary
- Key files:
  - app.py: Flask app, data loading, plan generation, filters.
  - templates/index.html, templates/plan.html, templates/base.html.
  - static/style.css.
  - data/diseases.json.
  - requirements.txt, Procfile, render.yaml, runtime.txt.
- Algorithm: round-robin selection per meal type from filtered foods, compile shopping list counts, and surface avoid items.

6. Testing and Validation
- Manual testing scenarios: disease/diet combinations, missing inputs, rendering on desktop/mobile.
- Data checks: ensure every disease has beneficial items and avoid list; verify vegetarian/non‑vegetarian tags.

7. Deployment
- GitHub repo created and pushed.
- Render readiness: gunicorn entry (Procfile), PORT env handling, Python version pinned, render.yaml blueprint.
- Demo tunnels generated via Cloudflare for quick reviews.

8. Results
- Working 7-day plan generator with expanded Indian meal options across multiple conditions.
- Non-functional: responsive UI, quick generation (<1s local), minimal memory footprint.

9. Individual Contribution (PM/Lead)
- Requirements gathering, scope definition, success criteria.
- Task breakdown, role assignments, review/QA cadence.
- Coordinated dataset curation, feature prioritization (meal variety, avoid list clarity).
- Oversaw deployment readiness (Render), repo setup, and documentation.

10. Timeline (Milestones)
- Week 1: Planning, requirements, tech stack confirmation.
- Week 2: MVP (Flask, basic diseases, templates) + repo setup.
- Week 3: Dataset expansion, UI polish, Windows launchers.
- Week 4: Deploy readiness (Render), test rounds, report packaging.

11. Challenges and Mitigation
- Public link stability: switched to Render for a permanent URL.
- Dataset balance: ensured each disease has enough Indian foods across meals.
- Windows environment friction: portable scripts with self-bootstrapping venv.

12. Future Work
- Calorie targets and macronutrient constraints.
- Allergy filters and regional language support.
- User accounts and saved plans.

13. Conclusion
The app achieves the objective of generating condition-aware diet plans with multiple dietary preferences and practical outputs (avoid/shopping lists). The delivery includes source code, deployment readiness, and reports for individual roles.

References
- Flask Documentation (https://flask.palletsprojects.com/)
- Jinja2 Documentation (https://jinja.palletsprojects.com/)
- Cloudflare Tunnel (https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/)
- Render Python Docs (https://render.com/docs/deploy-python)

Appendix A — How to Run Locally (Windows)
1) PowerShell:
   cd C:\Users\chira\diet-planner
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   python app.py
2) Open http://localhost:5000

Appendix B — Deploy to Render
- Use render.yaml blueprint or create a Web Service with:
  Build: pip install -r requirements.txt
  Start: gunicorn app:app
  Env: PYTHON_VERSION=3.11.8

Appendix C — Demo Link (Temporary)
- Double-click “Health Diet Chart (Public Link)” on Desktop to generate a temporary URL.

