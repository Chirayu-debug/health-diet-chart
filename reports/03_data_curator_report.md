# Health Diet Chart — Capstone Report (Data Curator)

Student: <Member Name>
Role: Data Curator (Nutrition Content)
Department/College: <Your College>
Date: <DD MMM YYYY>

1. Abstract
This report focuses on the curation and structuring of disease-specific meal recommendations used by the app. I designed the JSON schema and compiled Indian meal options for multiple conditions, ensuring diet tags and meal assignments are accurate.

2. Responsibilities
- Define data schema for diseases and food items.
- Curate beneficial foods and avoid lists for each disease.
- Expand Indian meal options per meal slot to increase plan variety.
- Validate consistency of diet tags and meal types.

3. Dataset Design
- File: data/diseases.json
- Structure:
  - disease_key: {
    - beneficial: [ { name, diet[], meals[], sides[], note } ]
    - avoid: [ list of strings ]
  }
- Diet tags: vegan, vegetarian, non_vegetarian (and app supports any).
- Meal slots: breakfast, lunch, snack, dinner.

4. Curation Process
- Sources: general nutrition guidance for conditions (non-medical, informational)
- Goals: low‑sodium options (hypertension), low‑GI/high‑fiber (diabetes), anti‑inflammatory (arthritis), gluten‑free (celiac), etc.
- Indian foods emphasized: ragi dosa, idli, poha, khichdi, rajgira/jowar/bajra rotis, lauki dishes, palak chole, tandoori fish/chicken, etc.

5. Quality Checks
- Each disease has at least 6–10 beneficial options spread across meals.
- Avoid lists reflect common triggers (e.g., sugary drinks, high‑sodium pickles).
- Cross-check veg/non‑veg tagging to avoid conflicts.

6. Results
- Expanded data coverage: diabetes, hypertension, hyperlipidemia, GERD, anemia, arthritis, PCOS, hypothyroidism, CKD, celiac, IBS, gout, NAFLD, migraine, osteoporosis, slip disc, weak bones, thyroid, cancer support.
- Improved per‑meal rotation variety to reduce repetition across 7 days.

7. Individual Contribution Summary
- Authored and iteratively refined data/diseases.json.
- Ensured alignment of dataset with UI/algorithm expectations.
- Documented schema and tagging rules.

8. Challenges and Mitigation
- Balancing cultural familiarity and health guidance: prioritized commonly known Indian dishes with healthier prep methods.
- Ensuring variety for each meal slot: added fallback items and sides.

9. Future Work
- Add portion sizes, calories, and macro breakdown.
- Regional language aliases and seasonal substitutions.

Appendix — Files
- data/diseases.json (primary), README references for usage.
