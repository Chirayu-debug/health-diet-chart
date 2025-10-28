# Health Diet Chart — Capstone Report (Frontend/UI Engineer)

Student: <Member Name>
Roll No: <Roll No>
Role: Frontend/UI Engineer
Department/College: <Your College>
Date: <DD MMM YYYY>

## 1) Project Summary
The site lets users pick a condition and diet preference, then shows a 7‑day plan with per‑meal details, foods to avoid, and a shopping list. I implemented the Jinja2 templates and CSS styling for a clean, responsive experience.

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
- 5) Individual Work (Detailed) — Frontend/UI Engineer
  - Work Done in Detail
  - Challenges Faced
- 6) Conclusions and Future Work

<div style="page-break-after: always;"></div>

## 4) Introduction
### Objective of the Project
- Present generated meal plans clearly across devices with minimal friction.

### Key Features
- Clean, responsive layout with cards and table wrappers.
- Conditional rendering for sides and notes.
- Error/alert styles and helpful guidance text.

### Applications
- Student demos, patient/caregiver viewing on mobile/desktop, quick plan reviews.

<div style="page-break-after: always;"></div>

## 5) Individual Work (Detailed) — Frontend/UI Engineer
### Work Done in Detail
- Template architecture
  - base.html shell (header/footer, shared CSS), index.html (form with disease/diet selectors), plan.html (7‑day grid).
  - Used concise template logic and a custom filter (diet_label) for readability.
- Visual design and CSS
  - Implemented dark theme with card layout, gradient header, responsive table wrapper for small screens.
  - Button/alert styles, semantic spacing, typographic hierarchy; ensured focus/hover states.
- UX and accessibility
  - Clear labels, required field cues, friendly error messaging; consistent heading structure.
  - Ensured keyboard navigability; avoided layout shifts; readable contrast.
- Content presentation
  - Compact meal cells with name, optional sides, and notes; avoided excessive line‑wrapping.
  - Added shopping list two‑column layout and distinct avoid list styling.
- Collaboration and iteration
  - Synced variable names with backend context; reduced template branching by pushing logic into Python.
  - Adjusted table columns and wrappers after cross‑device checks.

### Challenges Faced
- Handling long/overflowing tables on small screens.
- Keeping template variables in sync with backend context.
- Balancing detail (notes/sides) with readability.

<div style="page-break-after: always;"></div>

## 6) Conclusions and Future Work
### Conclusions
- The UI remains simple and readable while conveying all key information.

### Future Work
- Print/PDF styles, icons for diet types, accessibility refinements.

<div style="page-break-after: always;"></div>

## References
- Jinja2 Documentation — https://jinja.palletsprojects.com/
- Flask Documentation — https://flask.palletsprojects.com/
- Render (Deploy Python) — https://render.com/docs/deploy-python
- NIH: DASH Eating Plan — https://www.nhlbi.nih.gov/education/dash-eating-plan
- FSSAI: Eat Right India — https://eatrightindia.gov.in/
