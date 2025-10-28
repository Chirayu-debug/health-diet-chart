# Health Diet Chart — Capstone Report (Project Manager / Team Lead)

Student: <Member Name>
Roll No: <Roll No>
Role: Project Manager / Team Lead
Department/College: <Your College>
Date: <DD MMM YYYY>

## 1) Project Summary
Health Diet Chart is a Python (Flask) web app that generates a 7‑day meal plan tailored to medical conditions (e.g., diabetes, hypertension, GERD) and diet preferences (vegan/vegetarian/non‑vegetarian). For a selected condition and diet, it recommends per‑meal items, lists foods to avoid, and produces a shopping list. Data is curated in JSON; UI uses Jinja2 templates and CSS. The app is deployment‑ready for platforms like Render using gunicorn.

<div style="page-break-after: always;"></div>

## 2) Team Work Summary (Brief)

| Member Name      | Role                     | Brief Contribution                                  |
|------------------|--------------------------|-----------------------------------------------------|
| <Name 1>         | Project Manager / Lead   | Planning, scope, reviews, repo/deploy readiness     |
| <Name 2>         | Backend Engineer         | Flask routes, plan algorithm, env/PORT, gunicorn    |
| <Name 3>         | Data Curator             | diseases.json schema, curation of Indian meals      |
| <Name 4>         | Frontend/UI Engineer     | Jinja2 templates, responsive CSS, UX improvements   |
| <Name 5>         | DevOps/Deployment Eng.   | Windows launchers, public demo, Render blueprint    |

<div style="page-break-after: always;"></div>

## 3) Table of Contents
- 1) Project Summary
- 2) Team Work Summary (Brief)
- 3) Table of Contents
- 4) Introduction
  - Objective of the Project
  - Key Features
  - Applications
- 5) Individual Work (Detailed) — Project Manager / Team Lead
  - Work Done in Detail
  - Challenges Faced
- 6) Conclusions and Future Work

<div style="page-break-after: always;"></div>

## 4) Introduction
### Objective of the Project
- Provide a simple website to generate weekly meal plans tailored to medical conditions and dietary preferences.
- Present foods to include and avoid, plus a practical shopping list.
- Ensure quick access and clear UI for non-technical users.

### Key Features
- Disease selection and diet preference (vegan/vegetarian/non‑vegetarian/any).
- 7‑day plan grid (breakfast, lunch, snack, dinner) with sides and notes.
- Foods‑to‑avoid list and compiled shopping list.
- Ready for cloud deployment (gunicorn/Render).

### Applications
- Patient education and daily meal planning.
- Caregivers and students learning diet planning.
- Quick demos for nutrition counseling classes.

<div style="page-break-after: always;"></div>

## 5) Individual Work (Detailed) — Project Manager / Team Lead
### Work Done in Detail
- Project planning and governance
  - Defined scope, non‑goals, success metrics (functional completeness, UX clarity, deployability).
  - Created milestone plan (MVP → dataset expansion → UI polish → deploy readiness) and RACI for 5 roles.
  - Maintained risk register (public link instability, data sufficiency, Windows environment) with mitigations and owners.
- Backlog and requirements management
  - Converted user needs into epics/stories (disease filters, diet modes, 7‑day grid, avoid/shopping lists).
  - Prioritized must‑have vs nice‑to‑have (calories/macros deferred) to hit deadlines.
- Technical coordination and reviews
  - Reviewed data schema and curation rules; enforced diet tags and per‑meal coverage for each disease.
  - Performed template/route contract reviews (context keys, filters, error messaging).
  - Facilitated test pass sessions across key combos (disease × diet × meal) and captured defects.
- Quality assurance and acceptance
  - Authored QA checklist (render correctness, no empty cells, avoid list present, page loads <1s locally).
  - Drove fixes for edge cases (empty meal buckets, label mismatches) before acceptance sign‑off.
- Repository, documentation, and submission packaging
  - Organized repo layout, contribution guidelines, and README quickstarts.
  - Structured five individual reports with consistent sections and page breaks; added references.
- Deployment readiness and stakeholder handoff
  - Standardized on Render (gunicorn, PORT env) for a stable evaluation link; documented setup.
  - Prepared faculty demo flow (disease selection → plan review → avoid/shopping) and fallback tunnel for emergencies.

### Challenges Faced
- Balancing scope and time while maintaining data variety across diseases/meal slots.
- Temporary public demo links were unstable; standardized on Render for permanence.
- Synchronizing five roles; used checklists and milestone acceptance criteria.

<div style="page-break-after: always;"></div>

## 6) Conclusions and Future Work
### Conclusions
- The app achieves condition‑aware meal planning with clear avoid and shopping lists in a clean UI; repo/deploy are ready.

### Future Work
- Calorie/macronutrient targets and portion sizes.
- Allergy filters; multilingual labels; PDF export.
- Accounts to save/share plans; CI/CD to Render.

<div style="page-break-after: always;"></div>

## References
- Flask Documentation — https://flask.palletsprojects.com/
- Jinja2 Documentation — https://jinja.palletsprojects.com/
- Gunicorn Documentation — https://docs.gunicorn.org/
- Render (Deploy Python) — https://render.com/docs/deploy-python
- Cloudflare Tunnel — https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/
- NIH: DASH Eating Plan — https://www.nhlbi.nih.gov/education/dash-eating-plan
- FSSAI: Eat Right India — https://eatrightindia.gov.in/
