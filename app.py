from __future__ import annotations
import json
import itertools
import os
from pathlib import Path
from typing import Dict, List, Any

from flask import Flask, render_template, request

BASE_DIR = Path(__file__).parent
DATA_FILE = BASE_DIR / "data" / "diseases.json"

app = Flask(__name__)

# Load disease data once at startup
with DATA_FILE.open("r", encoding="utf-8") as f:
    DISEASE_DATA: Dict[str, Any] = json.load(f)

DIET_LABELS = {
    "any": "Any (veg & non-veg)",
    "vegan": "Vegan",
    "vegetarian": "Vegetarian",
    "non_vegetarian": "Non-vegetarian",
}

MEALS = ["breakfast", "lunch", "snack", "dinner"]


def _filter_by_diet(items: List[Dict[str, Any]], diet: str) -> List[Dict[str, Any]]:
    if diet == "any":
        return items
    return [it for it in items if diet in it.get("diet", [])]


def _by_meal(items: List[Dict[str, Any]]) -> Dict[str, List[Dict[str, Any]]]:
    per_meal: Dict[str, List[Dict[str, Any]]] = {m: [] for m in MEALS}
    fallback: List[Dict[str, Any]] = []
    for it in items:
        meals = it.get("meals")
        if not meals:
            fallback.append(it)
            continue
        for m in meals:
            if m in per_meal:
                per_meal[m].append(it)
    # If a meal bucket is empty, seed with fallbacks
    for m in MEALS:
        if not per_meal[m]:
            per_meal[m] = list(fallback)
    return per_meal


def generate_weekly_plan(disease_key: str, diet: str) -> Dict[str, Any]:
    disease = DISEASE_DATA[disease_key]
    beneficial = _filter_by_diet(disease.get("beneficial", []), diet)
    avoid = disease.get("avoid", [])

    per_meal = _by_meal(beneficial)

    # Create round-robin iterators for each meal
    iters = {m: itertools.cycle(per_meal[m]) if per_meal[m] else itertools.cycle([{"name": "Salad", "diet": ["vegan", "vegetarian"], "meals": [m]}]) for m in MEALS}

    week = []
    shopping: Dict[str, int] = {}

    for day_idx in range(7):
        day_plan = {"day": f"Day {day_idx + 1}", "meals": {}}
        for m in MEALS:
            item = next(iters[m])
            name = item.get("name", "Meal")
            # optionally include sides or notes
            sides = item.get("sides", [])
            note = item.get("note")
            entry = {"name": name, "sides": sides, "note": note}
            day_plan["meals"][m] = entry

            # update shopping list counts
            shopping[name] = shopping.get(name, 0) + 1
            for s in sides:
                shopping[s] = shopping.get(s, 0) + 1
        week.append(day_plan)

    # Produce a sorted shopping list
    shopping_list = sorted(({"item": k, "count": v} for k, v in shopping.items()), key=lambda x: x["item"].lower())

    return {
        "disease": disease_key,
        "diet": diet,
        "week": week,
        "avoid": avoid,
        "shopping_list": shopping_list,
    }


@app.route("/", methods=["GET", "POST"])
def index():
    diseases = sorted(DISEASE_DATA.keys())
    diets = DIET_LABELS

    if request.method == "POST":
        disease = request.form.get("disease")
        diet = request.form.get("diet", "any")
        if disease not in DISEASE_DATA:
            return render_template("index.html", diseases=diseases, diets=diets, error="Please select a valid disease.")
        plan = generate_weekly_plan(disease, diet)
        return render_template("plan.html", plan=plan, diets=diets)

    return render_template("index.html", diseases=diseases, diets=diets)


@app.template_filter("diet_label")
def diet_label(diet_key: str) -> str:
    return DIET_LABELS.get(diet_key, diet_key)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    debug = os.environ.get("FLASK_DEBUG", "").lower() in ("1", "true", "yes")
    app.run(host="0.0.0.0", port=port, debug=debug)
