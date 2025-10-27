/* Diet Planner logic */
(function () {
  const form = document.getElementById('planner-form');
  const diseasesSelect = document.getElementById('diseases');
  const daysSelect = document.getElementById('days');
  const excludeInput = document.getElementById('exclude');
  const reliefSection = document.getElementById('relief');
  const reliefList = document.getElementById('relief-list');
  const planSection = document.getElementById('plan');
  const planContent = document.getElementById('plan-content');
  const printBtn = document.getElementById('printBtn');
  const clearBtn = document.getElementById('clearBtn');

  const sample = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function init() {
    // Populate diseases
    const keys = Object.keys(window.DISEASE_RULES).sort();
    for (const k of keys) {
      const opt = document.createElement('option');
      opt.value = k; opt.textContent = window.DISEASE_RULES[k].name;
      diseasesSelect.appendChild(opt);
    }

    printBtn.addEventListener('click', () => window.print());
    clearBtn.addEventListener('click', () => {
      diseasesSelect.selectedIndex = -1;
      (form.elements['diet'][1] || {}).checked = true; // vegetarian default
      daysSelect.value = '3';
      excludeInput.value = '';
      reliefSection.classList.add('hidden');
      planSection.classList.add('hidden');
      reliefList.innerHTML = '';
      planContent.innerHTML = '';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      generate();
    });
  }

  function getPreference() {
    const radios = Array.from(document.querySelectorAll('input[name="diet"]'));
    const checked = radios.find(r => r.checked);
    return checked ? checked.value : 'vegetarian';
  }

  function getSelectedDiseases() {
    return Array.from(diseasesSelect.selectedOptions).map(o => o.value);
  }

  function getExclusions() {
    return excludeInput.value.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  }

  function mergeDiseaseRules(selected) {
    const out = { avoidTags: new Set(), preferTags: new Set(), notes: [] };
    for (const key of selected) {
      const r = window.DISEASE_RULES[key];
      r.avoidTags.forEach(t => out.avoidTags.add(t));
      r.preferTags.forEach(t => out.preferTags.add(t));
      if (r.notes && r.notes.length) out.notes.push(`• ${r.name}: ${r.notes.join(' ')}`);
    }
    return out;
  }

  function allowedByPreference(food, pref) {
    if (pref === 'mixed') return true; // allow all, we'll mix later
    const allow = pref === 'vegan' ? ['vegan'] : (pref === 'vegetarian' ? ['vegan','vegetarian'] : ['vegan','vegetarian','nonveg']);
    return food.diets.some(d => allow.includes(d));
  }

  function isAllowed(food, pref, avoidTags, exclusions) {
    if (!allowedByPreference(food, pref)) return false;
    if (food.tags.some(t => avoidTags.has(t))) return false;
    const lname = food.name.toLowerCase();
    if (exclusions.some(ex => lname.includes(ex))) return false;
    return true;
  }

  function scoreFood(food, preferTags) {
    return food.tags.reduce((acc, t) => acc + (preferTags.has(t) ? 1 : 0), 0);
  }

  function pickFoods(pool, count, preferTags) {
    const sorted = pool
      .map(f => ({ f, s: scoreFood(f, preferTags) + Math.random() * 0.3 }))
      .sort((a, b) => b.s - a.s)
      .map(x => x.f);
    const picks = [];
    const used = new Set();
    for (const item of sorted) {
      if (picks.length >= count) break;
      if (used.has(item.name)) continue;
      picks.push(item);
      used.add(item.name);
    }
    return picks;
  }

  function generateDay(pref, avoidTags, preferTags, exclusions, forceVegOnly = false) {
    // Build candidate pools by category
    const pools = {};
    for (const cat of ['carb','protein','vegetable','fruit','snack','fat','beverage','soup']) {
      pools[cat] = window.FOODS.filter(f => f.category === cat && isAllowed(
        // in mixed mode, optionally skip non-veg half the time
        forceVegOnly && f.diets.includes('nonveg') ? { ...f, diets: ['vegan','vegetarian'] } : f,
        forceVegOnly ? 'vegetarian' : pref,
        avoidTags,
        exclusions
      ));
    }

    // Assemble meals
    const breakfast = [
      ...pickFoods(pools.carb, 1, preferTags),
      ...pickFoods(pools.protein, 1, preferTags),
      ...pickFoods(pools.fruit, 1, preferTags)
    ];

    const lunch = [
      ...pickFoods(pools.carb, 1, preferTags),
      ...pickFoods(pools.protein, 1, preferTags),
      ...pickFoods(pools.vegetable, 2, preferTags)
    ];

    const snack = pickFoods([...pools.snack, ...pools.fruit], 1, preferTags);

    const dinner = [
      ...pickFoods(pools.soup.length ? pools.soup : pools.vegetable, 1, preferTags),
      ...pickFoods(pools.protein, 1, preferTags),
      ...pickFoods(pools.carb, 1, preferTags)
    ];

    return { breakfast, lunch, snack, dinner };
  }

  function mealList(items) {
    const li = items.map(it => `<li>${it.name}</li>`).join('');
    return `<ul>${li}</ul>`;
  }

  function renderPlan(days, plan) {
    planContent.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'grid plan';

    for (let i = 0; i < days; i++) {
      const d = plan[i];
      const card = document.createElement('div');
      card.className = 'meal';
      card.innerHTML = `
        <div class="badge">Day ${i + 1}</div>
        <h3>Breakfast</h3>
        ${mealList(d.breakfast)}
        <h3>Lunch</h3>
        ${mealList(d.lunch)}
        <h3>Snack</h3>
        ${mealList(d.snack)}
        <h3>Dinner</h3>
        ${mealList(d.dinner)}
      `;
      wrap.appendChild(card);
    }

    planContent.appendChild(wrap);
  }

  function renderRelief(notes) {
    reliefList.innerHTML = notes.map(n => `<li>${n}</li>`).join('');
  }

  function generate() {
    const selected = getSelectedDiseases();
    const pref = getPreference();
    const days = parseInt(daysSelect.value, 10) || 3;
    const exclusions = getExclusions();

    const merged = mergeDiseaseRules(selected.length ? selected : ['general']);

    // Build days; in mixed mode, alternate veg/non-veg leaning
    const plan = [];
    for (let i = 0; i < days; i++) {
      const forceVeg = pref === 'mixed' ? (i % 2 === 0) : false;
      plan.push(generateDay(pref, merged.avoidTags, merged.preferTags, exclusions, forceVeg));
    }

    // Render
    if (merged.notes.length) {
      reliefSection.classList.remove('hidden');
      renderRelief(merged.notes);
    } else {
      reliefSection.classList.add('hidden');
      reliefList.innerHTML = '';
    }

    planSection.classList.remove('hidden');
    renderPlan(days, plan);
  }

  // Kickoff
  document.addEventListener('DOMContentLoaded', init);
})();
