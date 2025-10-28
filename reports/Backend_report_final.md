# Health Diet Chart — Capstone Report (Backend Engineer)

Student: <Member Name>
Roll No: <Roll No>
Role: Backend Engineer (Flask)
Department/College: <Your College>
Date: <DD MMM YYYY>

## 1) Project Summary
Python (Flask) app that generates a 7‑day diet plan for a chosen medical condition and diet type. The backend loads curated JSON data, filters per diet/meal, assembles a plan, and renders pages via Jinja2. It’s platform‑ready using gunicorn and the PORT environment variable.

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
- 5) Individual Work (Detailed) — Backend Engineer
  - Work Done in Detail
  - Challenges Faced
- 6) Conclusions and Future Work

<div style="page-break-after: always;"></div>

## 4) Introduction
### Objective of the Project
- Provide condition‑aware meal plans with diet preferences and clear avoid lists.

### Key Features
- Flask backend with deterministic weekly plan generation.
- Diet filtering and meal bucketing (breakfast/lunch/snack/dinner).
- Shopping list aggregation and avoid list display.
- Production server (gunicorn) and PORT env support.

### Applications
- Educational demos in nutrition/health courses.
- Quick planning aid for patients/caregivers.

<div style="page-break-after: always;"></div>

## 5) Individual Work (Detailed) — Backend Engineer
### Work Done in Detail
- Routing, validation, and view rendering
  - Implemented GET (form) and POST (plan generation) routes with basic validation and error paths.
  - Ensured idempotent rendering and safe template context (no None leaks, default values present).\r
- Plan generation algorithm
  - Built dietary filter (vegan/vegetarian/non_vegetarian/any) and meal bucketing (breakfast/lunch/snack/dinner).
  - Used round‑robin iterators per meal to maximize variety over 7 days; designed graceful fallbacks when buckets are sparse.
  - Aggregated shopping items with frequency counts; produced stable ordering for readability.
- Data loading and schema adherence
  - Loaded JSON once at startup; validated required keys and optional metadata (sides, note).
  - Added typed helpers and guardrails to prevent KeyError/IndexError from malformed items.
- Template integration
  - Introduced Jinja2 filter diet_label; ensured consistent keys (plan.week, plan.avoid, plan.shopping_list).
  - Structured context to keep templates logic‑light and focused on display.
- Performance and reliability
  - Kept algorithm O(weeks × meals) with constant‑time iteration; startup JSON parse once.
  - Added deterministic iteration seed via item order to simplify testing.
- Deployment readiness
  - PORT environment handling; gunicorn entrypoint; requirements/Procfile updates; render.yaml and runtime.txt.
  - Ensured compatibility with Windows local runs and Linux hosts.
- Testing and diagnostics
  - Exercised combinations across diseases/diets; verified no empty meal cells and accurate shopping counts.
  - Logged edge cases and refined fallbacks to avoid repetition.

### Challenges Faced
- Empty meal buckets for some diseases → meal‑level fallbacks.
- Diet tag consistency → validated list‑based tags, presence checks.
- Environment differences → standardized with gunicorn and env vars.

<div style="page-break-after: always;"></div>

## 6) Conclusions and Future Work
### Conclusions
- Backend reliably produces 7‑day plans and integrates cleanly with templates and data.

### Future Work
- Calories/macros and portion sizes; PDF export; caching/DB for personalization.

<div style="page-break-after: always;"></div>

## References
- Flask Documentation — https://flask.palletsprojects.com/
- Jinja2 Documentation — https://jinja.palletsprojects.com/
- Gunicorn Documentation — https://docs.gunicorn.org/
- Render (Deploy Python) — https://render.com/docs/deploy-python
- Cloudflare Tunnel — https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/
- NIH: DASH Eating Plan — https://www.nhlbi.nih.gov/education/dash-eating-plan
- FSSAI: Eat Right India — https://eatrightindia.gov.in/
