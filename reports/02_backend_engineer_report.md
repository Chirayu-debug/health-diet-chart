# Health Diet Chart — Capstone Report (Backend Engineer)

Student: <Member Name>
Role: Backend Engineer (Flask)
Department/College: <Your College>
Date: <DD MMM YYYY>

1. Abstract
This report covers my backend work building a Flask web application to generate 7‑day diet plans for medical conditions with diet preferences. I implemented routing, data loading, plan generation logic, filters, and deployment readiness.

2. Responsibilities and Deliverables
- Flask app structure and request handling.
- Plan generation algorithm (meal rotation, shopping list, avoid list).
- Data loading from JSON, validation, and templating context.
- Environment/config support and production server integration (gunicorn, PORT).

3. Implementation Details
- app.py
  - Load disease data from data/diseases.json at startup.
  - POST form handler to build a plan for selected disease and diet.
  - Algorithm: for each meal slot (breakfast/lunch/snack/dinner), cycle through appropriate options filtered by diet and meal; accumulate a shopping list and present avoid items.
  - Jinja2 filter diet_label for human-readable diet names.
  - Production readiness: read PORT from env; compatible with gunicorn.
- Key functions:
  - _filter_by_diet(items, diet): filters items by diet tag.
  - _by_meal(items): buckets items by meal type with fallback.
  - generate_weekly_plan(disease_key, diet): returns week plan, avoid, shopping.

4. Data Contract
- diseases.json structure:
  - beneficial: list of { name, diet[], meals[], sides[], note }
  - avoid: list of strings
- Diet tags: vegan, vegetarian, non_vegetarian, any.

5. Testing
- Unit-like manual checks: edge cases with empty meal buckets, diet=any, invalid disease.
- Smoke tests across common diseases to ensure at least one option per meal.

6. Deployment Readiness
- requirements.txt includes Flask and gunicorn.
- Procfile: web: gunicorn app:app
- PORT environment support in app.py.
- render.yaml and runtime.txt added for Render.

7. Results
- Stable weekly plan generation (<100ms locally), deterministic rotation, valid shopping list aggregation.

8. Individual Contribution Summary
- Designed and implemented all backend functions and route handlers.
- Integrated environment/production server settings (PORT, gunicorn).
- Performed data sanity checks and improved error handling.

9. Challenges and Mitigations
- Missing meal slots for some diseases: added fallback logic per meal.
- Diet tag consistency: enforced lists and checks when filtering.

10. Future Enhancements
- Calorie/macronutrient targets and recipe quantities.
- Export plans to PDF and support login.

Appendix A — Key Files
- app.py, requirements.txt, Procfile, render.yaml, runtime.txt

Appendix B — How to Run
- Local: python app.py (after installing requirements)
- Production: gunicorn app:app (PORT injected by platform)
