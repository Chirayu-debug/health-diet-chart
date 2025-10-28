# Health Diet Chart — Capstone Report (Frontend/UI Engineer)

Student: <Member Name>
Role: Frontend/UI Engineer (HTML/CSS/Jinja2)
Department/College: <Your College>
Date: <DD MMM YYYY>

1. Abstract
This report describes my work on the user interface: page templates, layout, styling, and UX details to clearly present the form, 7‑day plan, avoid list, and shopping list.

2. Responsibilities
- Create responsive, accessible HTML templates using Jinja2.
- Design a clean UI theme with a dark palette, cards, tables, and alerts.
- Ensure consistency between template variables and backend context.

3. Implementation
- Templates
  - templates/base.html: site shell, header/footer, CSS link.
  - templates/index.html: form for disease + diet preference; validation and helpful text.
  - templates/plan.html: 7‑day grid with meal details, notes, avoid items, shopping list.
- Styling
  - static/style.css: dark theme, card layout, table styling, buttons, alerts; responsive table wrapper.
- UX Considerations
  - Clear labels and required fields.
  - Compact table with meal name, sides, and optional note.
  - Link back to create another plan.

4. Testing
- Manual tests on varied window sizes; checked overflow handling in tables.
- Verified conditional rendering of notes/sides.

5. Results
- A simple, responsive interface that surfaces key information without clutter.

6. Individual Contribution Summary
- Authored templates and CSS, coordinated with backend variable names and filters.
- Improved readability (colors, spacing), added help and error messages.

7. Future Enhancements
- Mobile-first navigation, print/PDF-friendly styles.
- Icons for diet types and disease badges.

Appendix — Files
- templates/base.html, templates/index.html, templates/plan.html, static/style.css
