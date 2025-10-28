# Health Diet Chart — Capstone Report (Data Curator)

Student: <Member Name>
Roll No: <Roll No>
Role: Data Curator (Nutrition Content)
Department/College: <Your College>
Date: <DD MMM YYYY>

## 1) Project Summary
The app provides 7‑day meal plans tailored to diseases and diet types. My work focused on curating Indian meal options and defining a consistent JSON schema so the backend could reliably assemble plans, avoid lists, and shopping lists.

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
- 5) Individual Work (Detailed) — Data Curator
  - Work Done in Detail
  - Challenges Faced
- 6) Conclusions and Future Work

<div style="page-break-after: always;"></div>

## 4) Introduction
### Objective of the Project
- Provide a curated, structured dataset that supports condition‑aware plans.

### Key Features
- Consistent schema (beneficial/avoid lists with diet and meal tags).
- Broad coverage of Indian dishes across diseases and meals.
- Notes and sides for context and variety.

### Applications
- Classroom demos and capstone evaluation.
- Baseline dataset for future calorie/macro extensions.

<div style="page-break-after: always;"></div>

## 5) Individual Work (Detailed) — Data Curator
### Work Done in Detail
- Schema design and normalization
  - Defined item fields (name, diet[], meals[], sides[], note) and disease fields (beneficial[], avoid[]).
  - Enforced consistent diet tag vocabulary and meal slot names to align with backend filters.
- Curation methodology
  - Compiled Indian meal options per disease emphasizing low‑GI, low‑sodium, anti‑inflammatory, or gluten‑free themes as applicable.
  - Balanced entries across breakfast/lunch/snack/dinner to avoid sparse buckets and repetition.
  - Added culturally familiar dishes (ragi dosa, idli/poha/khichdi, lauki sabzi, palak chole, bajra/jowar roti, tandoori fish/chicken).
  - Included notes/sides to diversify combinations without overwhelming the core plan.
- Data quality checks
  - Manual audits to ensure each disease exposes at least one option per meal under each diet mode.
  - Verified avoid lists reflect common triggers; removed ambiguous or duplicate items.
  - Spot‑tested rendering to confirm labels/notes display correctly in templates.
- Collaboration with engineering
  - Iterated on schema to support shopping list aggregation and meal notes.
  - Provided feedback to backend on fallbacks and ordering for user readability.

### Challenges Faced
- Balancing variety vs. health guidance; avoiding repetition across 7 days.
- Maintaining consistent tags for backend filters.

<div style="page-break-after: always;"></div>

## 6) Conclusions and Future Work
### Conclusions
- The dataset supports meaningful weekly plans with clear avoid guidance.

### Future Work
- Add portion sizes and calories; regional language names; seasonal substitutions.

<div style="page-break-after: always;"></div>

## References
- Flask Documentation — https://flask.palletsprojects.com/
- Jinja2 Documentation — https://jinja.palletsprojects.com/
- Render (Deploy Python) — https://render.com/docs/deploy-python
- Cloudflare Tunnel — https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/
- NIH: DASH Eating Plan — https://www.nhlbi.nih.gov/education/dash-eating-plan
- FSSAI: Eat Right India — https://eatrightindia.gov.in/
