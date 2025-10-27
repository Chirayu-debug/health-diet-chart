// Knowledge base: foods and disease rules
(function(){
  // Food catalog
  // category: carb, protein, vegetable, fruit, snack, fat, beverage, soup
  // diets: which patterns allow this food: vegan, vegetarian, nonveg
  // tags: features used by rules
  window.FOODS = [
    // Carbs / grains
    { name: 'Oats (porridge)', category: 'carb', diets: ['vegan','vegetarian','nonveg'], tags: ['whole_grain','low_gi','fiber_rich'] },
    { name: 'Whole wheat roti', category: 'carb', diets: ['vegan','vegetarian','nonveg'], tags: ['whole_grain','fiber_rich','low_gi'] },
    { name: 'Brown rice', category: 'carb', diets: ['vegan','vegetarian','nonveg'], tags: ['whole_grain','low_gi'] },
    { name: 'Quinoa', category: 'carb', diets: ['vegan','vegetarian','nonveg'], tags: ['whole_grain','low_gi','complete_protein'] },
    { name: 'Millet (ragi/bajra)', category: 'carb', diets: ['vegan','vegetarian','nonveg'], tags: ['whole_grain','low_gi','fiber_rich'] },
    { name: 'Poha (with veggies)', category: 'carb', diets: ['vegan','vegetarian','nonveg'], tags: ['moderate_gi'] },

    // Proteins
    { name: 'Tofu', category: 'protein', diets: ['vegan','vegetarian','nonveg'], tags: ['soy','plant_protein','low_gi'] },
    { name: 'Lentils/Dal', category: 'protein', diets: ['vegan','vegetarian','nonveg'], tags: ['legume','low_gi','iron_rich','fiber_rich','fodmap_high'] },
    { name: 'Chickpeas/Chana', category: 'protein', diets: ['vegan','vegetarian','nonveg'], tags: ['legume','fiber_rich','low_gi','fodmap_high'] },
    { name: 'Kidney beans/Rajma', category: 'protein', diets: ['vegan','vegetarian','nonveg'], tags: ['legume','fiber_rich','low_gi','fodmap_high'] },
    { name: 'Paneer (cottage cheese)', category: 'protein', diets: ['vegetarian','nonveg'], tags: ['dairy','protein'] },
    { name: 'Curd/Yogurt (unsweetened)', category: 'snack', diets: ['vegetarian','nonveg'], tags: ['dairy','probiotic','protein'] },
    { name: 'Eggs (boiled/omelette)', category: 'protein', diets: ['nonveg'], tags: ['egg','protein','selenium'] },
    { name: 'Chicken breast (grilled)', category: 'protein', diets: ['nonveg'], tags: ['lean_meat','protein'] },
    { name: 'Fish (salmon/rohu)', category: 'protein', diets: ['nonveg'], tags: ['fish','omega3','protein'] },

    // Vegetables
    { name: 'Spinach/Palak', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['iron_rich','fiber_rich','folate'] },
    { name: 'Broccoli', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['fiber_rich','goitrogen'] },
    { name: 'Carrot', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['fiber_rich','low_gi'] },
    { name: 'Cucumber', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['hydrating','low_gi'] },
    { name: 'Bottle gourd/Lauki', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['hydrating','gentle'] },
    { name: 'Zucchini', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['gentle','low_fodmap'] },
    { name: 'Bell pepper/Capsicum', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['vit_c'] },
    { name: 'Tomato', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['acidic','nightshade'] },
    { name: 'Onion', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['fodmap_high'] },
    { name: 'Garlic', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['fodmap_high'] },
    { name: 'Cauliflower', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['goitrogen','fodmap_high'] },
    { name: 'Cabbage', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['goitrogen','fodmap_high'] },
    { name: 'Okra/Bhindi', category: 'vegetable', diets: ['vegan','vegetarian','nonveg'], tags: ['fiber_rich'] },

    // Fruits
    { name: 'Apple', category: 'fruit', diets: ['vegan','vegetarian','nonveg'], tags: ['low_gi','fiber_rich'] },
    { name: 'Berries (strawberry/blueberry)', category: 'fruit', diets: ['vegan','vegetarian','nonveg'], tags: ['low_gi','antioxidant'] },
    { name: 'Guava', category: 'fruit', diets: ['vegan','vegetarian','nonveg'], tags: ['vit_c','fiber_rich'] },
    { name: 'Banana (small)', category: 'fruit', diets: ['vegan','vegetarian','nonveg'], tags: ['potassium','higher_gi'] },
    { name: 'Papaya', category: 'fruit', diets: ['vegan','vegetarian','nonveg'], tags: ['gentle'] },
    { name: 'Orange', category: 'fruit', diets: ['vegan','vegetarian','nonveg'], tags: ['citrus','acidic'] },

    // Snacks / fats / beverages / soups
    { name: 'Roasted chana/peanuts', category: 'snack', diets: ['vegan','vegetarian','nonveg'], tags: ['protein','fiber_rich','fodmap_high'] },
    { name: 'Mixed nuts (almond/walnut)', category: 'snack', diets: ['vegan','vegetarian','nonveg'], tags: ['healthy_fat','omega3','phosphorus_high'] },
    { name: 'Green tea', category: 'beverage', diets: ['vegan','vegetarian','nonveg'], tags: ['caffeine'] },
    { name: 'Lemon water', category: 'beverage', diets: ['vegan','vegetarian','nonveg'], tags: ['citrus','acidic'] },
    { name: 'Vegetable soup (non‑spicy)', category: 'soup', diets: ['vegan','vegetarian','nonveg'], tags: ['gentle','hydrating'] },
    { name: 'Tomato soup', category: 'soup', diets: ['vegan','vegetarian','nonveg'], tags: ['acidic'] },
    { name: 'Olive oil (1 tsp for cooking)', category: 'fat', diets: ['vegan','vegetarian','nonveg'], tags: ['healthy_fat'] },
    { name: 'Ghee (1 tsp)', category: 'fat', diets: ['vegetarian','nonveg'], tags: ['dairy'] },
  ];

  // Disease rules: preferTags added weight, avoidTags excluded
  window.DISEASE_RULES = {
    general: {
      name: 'General healthy diet',
      preferTags: new Set(['whole_grain','fiber_rich','plant_protein','omega3','probiotic','hydrating']),
      avoidTags: new Set([]),
      notes: ['Emphasize whole grains, vegetables, fruit, and lean proteins.']
    },
    diabetes: {
      name: 'Type 2 Diabetes / Prediabetes',
      preferTags: new Set(['low_gi','whole_grain','fiber_rich','plant_protein','omega3','probiotic']),
      avoidTags: new Set(['high_gi','higher_gi','sugary']),
      notes: ['Choose lower‑GI carbs, pair carbs with protein/fat, and avoid sugary drinks.']
    },
    hypertension: {
      name: 'Hypertension',
      preferTags: new Set(['potassium','fiber_rich','omega3','whole_grain','hydrating']),
      avoidTags: new Set(['high_sodium','sugary']),
      notes: ['Limit sodium, prefer potassium‑rich produce, include omega‑3 sources.']
    },
    gerd: {
      name: 'GERD / Acid reflux',
      preferTags: new Set(['gentle','hydrating']),
      avoidTags: new Set(['acidic','spicy','caffeine','mint']),
      notes: ['Avoid citrus, tomato, onion/garlic if sensitive, caffeine, and spicy foods; smaller meals help.']
    },
    gout: {
      name: 'Gout / Hyperuricemia',
      preferTags: new Set(['low_gi','whole_grain','hydrating','plant_protein']),
      avoidTags: new Set(['high_purine','organ_meat','sardine']),
      notes: ['Hydration and plant‑forward proteins; limit red meat and high‑purine foods.']
    },
    ckd: {
      name: 'Chronic kidney disease (non‑dialysis, general)',
      preferTags: new Set(['hydrating','low_gi']),
      avoidTags: new Set(['high_sodium','phosphorus_high','potassium']),
      notes: ['Discuss potassium/phosphorus limits with your nephrologist; moderate protein and sodium.']
    },
    hypothyroid: {
      name: 'Hypothyroidism',
      preferTags: new Set(['selenium','iodine','protein']),
      avoidTags: new Set(['goitrogen']),
      notes: ['Adequate iodine/selenium intake; cook crucifers; separate levothyroxine from calcium/iron.']
    },
    anemia: {
      name: 'Iron‑deficiency anemia',
      preferTags: new Set(['iron_rich','vit_c','protein']),
      avoidTags: new Set(['tea_with_meal']),
      notes: ['Pair iron sources with vitamin C; avoid tea/coffee with iron‑rich meals.']
    },
    pcos: {
      name: 'PCOS/Insulin resistance',
      preferTags: new Set(['low_gi','fiber_rich','omega3','plant_protein','whole_grain','probiotic']),
      avoidTags: new Set(['sugary','high_gi']),
      notes: ['Low‑GI, high‑fiber pattern with lean proteins and omega‑3s.']
    },
    ibs: {
      name: 'IBS (general)',
      preferTags: new Set(['gentle','low_fodmap']),
      avoidTags: new Set(['fodmap_high','spicy','caffeine']),
      notes: ['Trial low‑FODMAP with guidance; avoid triggers like onion/garlic/beans if symptomatic.']
    }
  };
})();
