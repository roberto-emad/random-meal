  var meals = [
    {
      name: "Butter Chicken",
      description: "Rich and creamy Indian curry with tender chicken pieces",
      image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80",
      rating: 4.7,
      reviews: 389,
      prepTime: 20,
      cookTime: 30,
      servings: 4,
      longPrep: true,
      ingredients: [
        { name: "Chicken thighs", amount: "600 g" },
        { name: "Plain yogurt", amount: "1/2 cup" },
        { name: "Butter", amount: "3 tbsp" },
        { name: "Tomato puree", amount: "1 cup" },
        { name: "Heavy cream", amount: "1/2 cup" }
      ],
      instructions: [
        "Marinate the chicken in yogurt and spices for 1 hour.",
        "Sear the chicken in butter until browned.",
        "Cook the tomato puree with spices for 8 minutes.",
        "Stir in the cream and add the chicken back.",
        "Simmer for 15 minutes until thick."
      ],
      nutrition: { calories: 450, protein: 38, carbs: 24, fat: 22, fiber: 4, sodium: 760 },
      chefTips: [
        "Marinate overnight for deeper flavor.",
        "Use full-fat yogurt so the sauce doesn't split.",
        "A pinch of sugar balances the acidity."
      ]
    },
    {
      name: "Margherita Pizza",
      description: "Classic Neapolitan pizza with fresh basil and mozzarella",
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800&q=80",
      rating: 4.8,
      reviews: 512,
      prepTime: 15,
      cookTime: 12,
      servings: 2,
      longPrep: false,
      ingredients: [
        { name: "Pizza dough", amount: "1 ball" },
        { name: "Crushed tomatoes", amount: "1/2 cup" },
        { name: "Fresh mozzarella", amount: "125 g" },
        { name: "Fresh basil", amount: "8 leaves" },
        { name: "Olive oil", amount: "2 tbsp" }
      ],
      instructions: [
        "Preheat the oven to its highest setting.",
        "Stretch the dough into a round.",
        "Spread the tomatoes leaving a border.",
        "Add mozzarella and drizzle with olive oil.",
        "Bake for 10-12 minutes until golden."
      ],
      nutrition: { calories: 620, protein: 26, carbs: 78, fat: 21, fiber: 3, sodium: 980 },
      chefTips: [
        "The hotter the oven, the better the crust.",
        "Don't overload the toppings.",
        "Use low-moisture mozzarella."
      ]
    },
    {
      name: "Pad Thai",
      description: "Stir-fried rice noodles with shrimp, peanuts and tamarind",
      image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=800&q=80",
      rating: 4.6,
      reviews: 274,
      prepTime: 15,
      cookTime: 15,
      servings: 3,
      longPrep: false,
      ingredients: [
        { name: "Rice noodles", amount: "250 g" },
        { name: "Shrimp", amount: "300 g" },
        { name: "Eggs", amount: "2" },
        { name: "Tamarind paste", amount: "2 tbsp" },
        { name: "Peanuts, crushed", amount: "1/4 cup" }
      ],
      instructions: [
        "Soak the noodles in warm water until soft.",
        "Mix tamarind paste, fish sauce and sugar into a sauce.",
        "Stir-fry the shrimp, then scramble the eggs.",
        "Add the noodles and sauce, toss well.",
        "Top with crushed peanuts and lime."
      ],
      nutrition: { calories: 510, protein: 30, carbs: 62, fat: 15, fiber: 3, sodium: 890 },
      chefTips: [
        "Prep everything first, this dish cooks fast.",
        "Don't over-soak the noodles.",
        "Balance sweet, sour and salty."
      ]
    },
    {
      name: "Classic Beef Tacos",
      description: "Seasoned ground beef in warm tortillas with fresh toppings",
      image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=800&q=80",
      rating: 4.5,
      reviews: 198,
      prepTime: 10,
      cookTime: 15,
      servings: 4,
      longPrep: false,
      ingredients: [
        { name: "Ground beef", amount: "500 g" },
        { name: "Corn tortillas", amount: "8" },
        { name: "Onion", amount: "1/2 cup" },
        { name: "Cheddar cheese", amount: "1 cup" },
        { name: "Salsa", amount: "1/2 cup" }
      ],
      instructions: [
        "Brown the beef with onion until cooked.",
        "Season with cumin and chili powder.",
        "Warm the tortillas.",
        "Fill with beef, cheese and lettuce.",
        "Top with salsa and serve."
      ],
      nutrition: { calories: 480, protein: 32, carbs: 34, fat: 24, fiber: 4, sodium: 710 },
      chefTips: [
        "Toast tortillas over a flame for smokiness.",
        "Drain excess fat.",
        "Let everyone build their own taco."
      ]
    },
    {
      name: "Creamy Mushroom Risotto",
      description: "Slow-cooked arborio rice with wild mushrooms and parmesan",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80",
      rating: 4.9,
      reviews: 341,
      prepTime: 10,
      cookTime: 35,
      servings: 4,
      longPrep: true,
      ingredients: [
        { name: "Arborio rice", amount: "1.5 cups" },
        { name: "Wild mushrooms", amount: "300 g" },
        { name: "Vegetable stock", amount: "5 cups" },
        { name: "White wine", amount: "1/2 cup" },
        { name: "Parmesan", amount: "3/4 cup" }
      ],
      instructions: [
        "Saute the mushrooms until golden.",
        "Cook the shallot, then toast the rice.",
        "Deglaze with white wine.",
        "Add warm stock slowly, stirring often.",
        "Fold in mushrooms and parmesan at the end."
      ],
      nutrition: { calories: 540, protein: 16, carbs: 68, fat: 20, fiber: 3, sodium: 640 },
      chefTips: [
        "Keep the stock warm the whole time.",
        "Stir often but not constantly.",
        "Finish off the heat for creaminess."
      ]
    },
    {
      name: "Grilled Salmon Bowl",
      description: "Flaky grilled salmon over rice with a soy-ginger glaze",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
      rating: 4.7,
      reviews: 226,
      prepTime: 15,
      cookTime: 12,
      servings: 2,
      longPrep: false,
      ingredients: [
        { name: "Salmon fillets", amount: "2" },
        { name: "Soy sauce", amount: "3 tbsp" },
        { name: "Honey", amount: "1 tbsp" },
        { name: "Steamed rice", amount: "2 cups" },
        { name: "Cucumber", amount: "1/2 cup" }
      ],
      instructions: [
        "Mix soy sauce, honey and ginger into a glaze.",
        "Brush the salmon and let it sit 10 minutes.",
        "Grill the salmon 4-5 minutes per side.",
        "Brush with more glaze near the end.",
        "Serve over rice with cucumber."
      ],
      nutrition: { calories: 470, protein: 34, carbs: 46, fat: 16, fiber: 3, sodium: 820 },
      chefTips: [
        "Pat the salmon dry before cooking.",
        "Don't glaze too early or it will burn.",
        "Rest the fish before slicing."
      ]
    }
  ]; 
  
 
  // 2) STATE: which meal is currently shown, and which tab is active
  var currentIndex = 0;
  var currentTab = "ingredients";
 
  // Show one meal's data on the page
  function showMeal(index) {
    var meal = meals[index]; // meal is one OBJECT from the meals ARRAY
 
    document.getElementById("mealImage").src = meal.image;
    document.getElementById("mealRating").innerHTML = meal.rating;
    document.getElementById("mealReviews").innerHTML = meal.reviews;
    document.getElementById("prepTime").innerHTML = meal.prepTime + " min";
    document.getElementById("cookTime").innerHTML = meal.cookTime + " min";
    document.getElementById("servings").innerHTML = meal.servings + " people";
    document.getElementById("mealDescription").innerHTML = meal.description;
 
    if (meal.longPrep === true) {
      document.getElementById("warningBanner").style.display = "block";
    } else {
      document.getElementById("warningBanner").style.display = "none";
    }
 
    // Build the Ingredients tab using a simple for loop
    var ingredientsHTML = "";
    for (var i = 0; i < meal.ingredients.length; i++) {
      var ing = meal.ingredients[i];
      ingredientsHTML += "<div class='ingredient-row'><span>" + ing.name +
        "</span><span>" + ing.amount + "</span></div>";
    }
    document.getElementById("tabIngredients").innerHTML = ingredientsHTML;
 
    // Build the Instructions tab
    var instructionsHTML = "<ol>";
    for (var i = 0; i < meal.instructions.length; i++) {
      instructionsHTML += "<li>" + meal.instructions[i] + "</li>";
    }
    instructionsHTML += "</ol>";
    document.getElementById("tabInstructions").innerHTML = instructionsHTML;
 
    // Build the Nutrition tab
    var nutritionHTML =
      "<div class='nutrition-item'>🔥 Calories: " + meal.nutrition.calories + " kcal</div>" +
      "<div class='nutrition-item'>💪 Protein: " + meal.nutrition.protein + " g</div>" +
      "<div class='nutrition-item'>🌾 Carbohydrates: " + meal.nutrition.carbs + " g</div>" +
      "<div class='nutrition-item'>🥓 Fat: " + meal.nutrition.fat + " g</div>" +
      "<div class='nutrition-item'>🌿 Fiber: " + meal.nutrition.fiber + " g</div>" +
      "<div class='nutrition-item'>🧂 Sodium: " + meal.nutrition.sodium + " mg</div>";
    document.getElementById("tabNutrition").innerHTML = nutritionHTML;
 
    // Build the Chef's Tips tab
    var tipsHTML = "";
    for (var i = 0; i < meal.chefTips.length; i++) {
      tipsHTML += "<p>👨‍🍳 " + meal.chefTips[i] + "</p>";
    }
    document.getElementById("tabTips").innerHTML = tipsHTML;
  }
 
  // Switch between tabs (only one div is shown at a time)
  function switchTab(tabName) {
    currentTab = tabName;
 
    document.getElementById("tabIngredients").style.display = "none";
    document.getElementById("tabInstructions").style.display = "none";
    document.getElementById("tabNutrition").style.display = "none";
    document.getElementById("tabTips").style.display = "none";
 
    if (tabName === "ingredients") {
      document.getElementById("tabIngredients").style.display = "block";
    } else if (tabName === "instructions") {
      document.getElementById("tabInstructions").style.display = "block";
    } else if (tabName === "nutrition") {
      document.getElementById("tabNutrition").style.display = "block";
    } else if (tabName === "tips") {
      document.getElementById("tabTips").style.display = "block";
    }
 
    // update the active button style
    var buttons = document.getElementsByClassName("tab-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.remove("active");
    }
    event.target.classList.add("active");
  } 
 
  // 3) MATH.RANDOM: pick a random meal from the array
  function pickRandomMeal() {
    var randomIndex = Math.floor(Math.random() * meals.length);
 
    // keep picking until we get a different meal than the current one
    while (randomIndex === currentIndex) {
      randomIndex = Math.floor(Math.random() * meals.length);
    }
 
    currentIndex = randomIndex;
    showMeal(currentIndex);
  }
 
  // Show the first meal when the page loads
  showMeal(currentIndex);
