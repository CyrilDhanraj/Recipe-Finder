
const recipes = [
  {
    id: 1, name: "Chicken Noodles", category: "Main Course",
    emoji: "🍜", time: "25 mins", difficulty: "Easy",
    description: "Tasty noodles mixed with chicken and fresh vegetables.",
    tags: ["chicken", "noodles", "chinese", "spicy", "dinner"],
    ingredients: ["1 packet noodles", "1 cup boneless chicken pieces", "1 small onion", "1 carrot", "1 capsicum", "1 tablespoon oil", "1 tablespoon soy sauce", "Salt and pepper"],
    steps: ["Boil the noodles and drain the water.", "Heat oil in a pan and cook the chicken until fully cooked.", "Add onion, carrot and capsicum. Cook for 3 minutes.", "Add the noodles, soy sauce, salt and pepper.", "Mix well and serve hot."]
  },
  {
    id: 2, name: "Vegetable Fried Rice", category: "Main Course",
    emoji: "🍚", time: "20 mins", difficulty: "Easy",
    description: "A quick rice dish with colourful vegetables.",
    tags: ["rice", "vegetable", "veggie", "chinese", "lunch"],
    ingredients: ["2 cups cooked rice", "1 carrot", "½ cup beans", "1 small onion", "1 tablespoon oil", "1 tablespoon soy sauce", "Salt and pepper"],
    steps: ["Heat oil in a pan.", "Add onion and vegetables. Cook until slightly soft.", "Add the cooked rice.", "Add soy sauce, salt and pepper.", "Mix everything and serve."]
  },
  {
    id: 3, name: "Chicken Biryani", category: "Main Course",
    emoji: "🍗", time: "50 mins", difficulty: "Medium",
    description: "A flavourful rice dish with chicken and spices.",
    tags: ["chicken", "rice", "biryani", "indian", "lunch"],
    ingredients: ["1 cup basmati rice", "250 g chicken", "1 onion", "1 tomato", "½ cup curd", "1 tablespoon ginger-garlic paste", "Biryani masala", "Salt and oil"],
    steps: ["Wash and soak the rice for 20 minutes.", "Heat oil and fry the sliced onion.", "Add ginger-garlic paste, tomato, chicken, curd and spices.", "Cook until the chicken is almost done.", "Add rice and enough water. Cover and cook until the rice is soft."]
  },
  {
    id: 4, name: "Creamy Tomato Pasta", category: "Main Course",
    emoji: "🍝", time: "25 mins", difficulty: "Easy",
    description: "Soft pasta covered in a simple tomato sauce.",
    tags: ["pasta", "tomato", "italian", "vegetarian", "dinner"],
    ingredients: ["1 cup pasta", "2 tomatoes", "2 garlic cloves", "1 small onion", "2 tablespoons milk or cream", "1 tablespoon oil", "Salt and pepper"],
    steps: ["Boil the pasta until soft and drain it.", "Heat oil and cook chopped garlic and onion.", "Add chopped tomatoes and cook until soft.", "Add milk or cream, salt and pepper.", "Add pasta, mix well and serve."]
  },
  {
    id: 5, name: "Crispy Potato Samosa", category: "Snacks",
    emoji: "🥟", time: "35 mins", difficulty: "Medium",
    description: "Crispy outside with a tasty potato filling.",
    tags: ["snack", "potato", "samosa", "tea time", "indian"],
    ingredients: ["2 cups plain flour", "3 boiled potatoes", "½ cup peas", "1 teaspoon chilli powder", "½ teaspoon cumin", "Salt", "Oil for frying"],
    steps: ["Mix flour, a little oil, salt and water to make a firm dough.", "Mash the boiled potatoes.", "Mix potatoes with peas, chilli powder, cumin and salt.", "Make small dough circles, cut them in half and shape into cones.", "Fill with the potato mixture and seal the edges.", "Fry on medium heat until golden and crisp."]
  },
  {
    id: 6, name: "Vegetable Sandwich", category: "Snacks",
    emoji: "🥪", time: "10 mins", difficulty: "Easy",
    description: "A fresh and simple sandwich for any time of day.",
    tags: ["snack", "sandwich", "bread", "vegetable", "breakfast"],
    ingredients: ["4 bread slices", "1 small cucumber", "1 tomato", "1 small onion", "2 tablespoons butter", "Green chutney or mayonnaise", "Salt and pepper"],
    steps: ["Wash and slice the vegetables.", "Spread butter and chutney or mayonnaise on the bread.", "Place cucumber, tomato and onion on the bread.", "Add salt and pepper.", "Cover with another slice and cut in half."]
  },
  {
    id: 7, name: "Onion Pakora", category: "Snacks",
    emoji: "🧅", time: "20 mins", difficulty: "Easy",
    description: "Crunchy onion bites, perfect with evening tea.",
    tags: ["snack", "onion", "pakora", "bhaji", "tea time", "indian"],
    ingredients: ["2 onions", "1 cup gram flour", "1 green chilli", "A few curry leaves", "½ teaspoon chilli powder", "Salt", "Water and oil"],
    steps: ["Slice the onions thinly.", "Mix onions with gram flour, chilli, curry leaves and salt.", "Add a little water to make a thick mixture.", "Heat oil in a pan.", "Drop small portions into the hot oil.", "Fry until golden and crisp."]
  },
  {
    id: 8, name: "Masala French Fries", category: "Snacks",
    emoji: "🍟", time: "25 mins", difficulty: "Easy",
    description: "Crispy potato fries with a simple spice mix.",
    tags: ["snack", "potato", "fries", "french fries", "masala"],
    ingredients: ["3 potatoes", "½ teaspoon chilli powder", "½ teaspoon pepper", "½ teaspoon salt", "Oil for frying"],
    steps: ["Peel and cut potatoes into long strips.", "Wash them and dry with a clean cloth.", "Heat oil in a pan.", "Fry the potato strips until golden.", "Sprinkle salt, chilli powder and pepper.", "Toss gently and serve."]
  },
  {
    id: 9, name: "Homemade Popcorn", category: "Snacks",
    emoji: "🍿", time: "10 mins", difficulty: "Easy",
    description: "A simple crunchy snack for movie time.",
    tags: ["snack", "popcorn", "corn", "movie", "quick"],
    ingredients: ["½ cup popcorn kernels", "1 tablespoon oil", "Salt to taste"],
    steps: ["Heat oil in a deep pot.", "Add the popcorn kernels and cover with a lid.", "Keep the heat on medium.", "Wait until the popping sounds slow down.", "Turn off the heat and add salt."]
  },
  {
    id: 10, name: "Banana Pancakes", category: "Breakfast",
    emoji: "🥞", time: "15 mins", difficulty: "Easy",
    description: "Soft and sweet pancakes made with banana.",
    tags: ["banana", "pancake", "breakfast", "sweet"],
    ingredients: ["1 ripe banana", "1 cup plain flour", "½ cup milk", "1 egg", "1 teaspoon sugar", "A little butter"],
    steps: ["Mash the banana in a bowl.", "Add flour, milk, egg and sugar.", "Mix until smooth.", "Heat a pan and add a little butter.", "Pour in a small amount of batter.", "Cook both sides until golden."]
  },
  {
    id: 11, name: "Masala Omelette", category: "Breakfast",
    emoji: "🍳", time: "10 mins", difficulty: "Easy",
    description: "An egg omelette with onion, chilli and simple spices.",
    tags: ["egg", "omelette", "breakfast", "protein"],
    ingredients: ["2 eggs", "1 small onion", "1 green chilli", "A few coriander leaves", "Salt and pepper", "1 teaspoon oil"],
    steps: ["Break the eggs into a bowl.", "Add chopped onion, chilli, coriander, salt and pepper.", "Beat everything with a fork.", "Heat oil in a pan.", "Pour in the egg mixture.", "Cook both sides until done."]
  },
  {
    id: 12, name: "Chocolate Mug Cake", category: "Desserts",
    emoji: "🍫", time: "5 mins", difficulty: "Easy",
    description: "A quick chocolate cake made in a mug.",
    tags: ["chocolate", "cake", "dessert", "sweet"],
    ingredients: ["4 tablespoons plain flour", "2 tablespoons sugar", "1 tablespoon cocoa powder", "3 tablespoons milk", "1 tablespoon oil", "A pinch of baking powder"],
    steps: ["Add flour, sugar, cocoa and baking powder to a large microwave-safe mug.", "Pour in milk and oil.", "Mix until there are no lumps.", "Microwave for about 1 to 2 minutes.", "Let it cool slightly before eating."]
  },
  {
    id: 13, name: "Fresh Lemon Juice", category: "Drinks",
    emoji: "🍋", time: "5 mins", difficulty: "Easy",
    description: "A refreshing lemon drink for a warm day.",
    tags: ["lemon", "juice", "drink", "summer", "refreshing"],
    ingredients: ["1 lemon", "1 glass cold water", "2 teaspoons sugar", "A pinch of salt", "Ice cubes"],
    steps: ["Cut the lemon and squeeze its juice into a glass.", "Add water, sugar and salt.", "Stir until the sugar melts.", "Add ice cubes and serve."]
  },
  {
    id: 14, name: "Garlic Bread", category: "Snacks",
    emoji: "🥖", time: "12 mins", difficulty: "Easy",
    description: "Toasted bread with butter, garlic and herbs.",
    tags: ["snack", "bread", "garlic", "cheese", "quick"],
    ingredients: ["4 bread slices", "2 tablespoons butter", "2 garlic cloves", "1 teaspoon mixed herbs", "A little grated cheese (optional)"],
    steps: ["Crush the garlic and mix it with butter.", "Add the herbs.", "Spread the mixture on the bread.", "Add cheese if you like.", "Toast on a pan until crisp and golden."]
  },
  {
    id: 15, name: "Paneer Roll", category: "Snacks",
    emoji: "🌯", time: "20 mins", difficulty: "Easy",
    description: "A soft wrap filled with tasty paneer and vegetables.",
    tags: ["snack", "paneer", "roll", "wrap", "vegetarian"],
    ingredients: ["2 chapatis", "1 cup paneer cubes", "1 small onion", "½ capsicum", "½ teaspoon chilli powder", "2 tablespoons curd", "Salt and oil"],
    steps: ["Heat a little oil in a pan.", "Add onion and capsicum. Cook for 2 minutes.", "Add paneer, chilli powder and salt.", "Cook for 3 to 4 minutes.", "Place the filling on a chapati.", "Add curd, roll it up and serve."]
  }
];

const recipeGrid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const recipeCount = document.getElementById("recipeCount");
const collectionTitle = document.getElementById("collectionTitle");
const resultMessage = document.getElementById("resultMessage");
const recipeModal = document.getElementById("recipeModal");
const recipeDetails = document.getElementById("recipeDetails");

let currentCategory = "All";
let showingFavourites = false;
let favourites = JSON.parse(localStorage.getItem("flavourVerseFavourites") || "[]");

function saveFavourites() {
  localStorage.setItem("flavourVerseFavourites", JSON.stringify(favourites));
}

function renderRecipes(list, message = "") {
  recipeGrid.innerHTML = "";
  recipeCount.textContent = `${list.length} recipes`;

  if (message) {
    resultMessage.textContent = message;
  }

  if (list.length === 0) {
    recipeGrid.innerHTML = `
      <div class="empty-message">
        <h3>No saved recipes yet ♥</h3>
        <p>Tap the heart on any recipe to save it here.</p>
      </div>`;
    return;
  }

  list.forEach(recipe => {
    const isSaved = favourites.includes(recipe.id);

    const card = document.createElement("article");
    card.className = "recipe-card";

    card.innerHTML = `
      <div class="recipe-art">${recipe.emoji}</div>
      <div class="recipe-info">
        <span class="recipe-category">${recipe.category}</span>
        <h3>${recipe.name}</h3>
        <p>${recipe.description}</p>
        <div class="recipe-meta">
          <span>⏱ ${recipe.time}</span>
          <span>👩‍🍳 ${recipe.difficulty}</span>
        </div>
        <div class="card-actions">
          <button class="view-recipe" data-id="${recipe.id}">View Recipe</button>
          <button class="save-recipe ${isSaved ? "saved" : ""}"
            data-id="${recipe.id}" aria-label="Save favourite">
            ${isSaved ? "♥" : "♡"}
          </button>
        </div>
      </div>`;

    recipeGrid.appendChild(card);
  });
}

function showRecipe(recipe) {
  recipeDetails.innerHTML = `
    <div class="modal-art">${recipe.emoji}</div>
    <span class="recipe-category">${recipe.category}</span>
    <h2>${recipe.name}</h2>
    <p>${recipe.description}</p>
    <p><strong>⏱ Time:</strong> ${recipe.time} &nbsp; | &nbsp;
       <strong>Level:</strong> ${recipe.difficulty}</p>

    <h3>🛒 Ingredients</h3>
    <ul>${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}</ul>

    <h3>👩‍🍳 How to Make It</h3>
    <ol>${recipe.steps.map(step => `<li>${step}</li>`).join("")}</ol>
  `;

  recipeModal.classList.add("open");
  recipeModal.setAttribute("aria-hidden", "false");
}

function searchRecipes(query) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

  if (!words.length) {
    showCurrentRecipes();
    return;
  }

  let results = recipes.map(recipe => {
    const searchableText = [
      recipe.name,
      recipe.category,
      recipe.description,
      ...recipe.tags,
      ...recipe.ingredients
    ].join(" ").toLowerCase();

    let score = 0;
    words.forEach(word => {
      if (recipe.name.toLowerCase().includes(word)) score += 5;
      else if (recipe.tags.some(tag => tag.includes(word))) score += 4;
      else if (recipe.category.toLowerCase().includes(word)) score += 3;
      else if (searchableText.includes(word)) score += 1;
    });

    return { recipe, score };
  }).filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.recipe);

  if (results.length > 0) {
    renderRecipes(results, `Recipes related to "${query}".`);
    return;
  }

  // If no exact match is found, suggest recipes from a related food category.
  const snackWords = ["snack", "chips", "fries", "samosa", "pakora", "sandwich", "roll"];
  const breakfastWords = ["breakfast", "morning", "pancake", "omelette", "egg"];
  const dessertWords = ["dessert", "sweet", "cake", "chocolate", "ice cream"];
  const drinkWords = ["drink", "juice", "water", "lemon", "shake"];

  let suggestedCategory = "Main Course";

  if (words.some(word => snackWords.some(term => term.includes(word) || word.includes(term)))) {
    suggestedCategory = "Snacks";
  } else if (words.some(word => breakfastWords.some(term => term.includes(word) || word.includes(term)))) {
    suggestedCategory = "Breakfast";
  } else if (words.some(word => dessertWords.some(term => term.includes(word) || word.includes(term)))) {
    suggestedCategory = "Desserts";
  } else if (words.some(word => drinkWords.some(term => term.includes(word) || word.includes(term)))) {
    suggestedCategory = "Drinks";
  }

  const suggestions = recipes.filter(recipe => recipe.category === suggestedCategory);

  renderRecipes(
    suggestions,
    `We couldn't find an exact match for "${query}", so here are some ${suggestedCategory.toLowerCase()} you might enjoy.`
  );
}

function showCurrentRecipes() {
  let list = recipes;

  if (showingFavourites) {
    list = recipes.filter(recipe => favourites.includes(recipe.id));
    collectionTitle.textContent = "Your Favourite Recipes";
    renderRecipes(list, "Your saved recipes, all in one place.");
    return;
  }

  if (currentCategory !== "All") {
    list = recipes.filter(recipe => recipe.category === currentCategory);
    collectionTitle.textContent = currentCategory;
  } else {
    collectionTitle.textContent = "Explore the Kitchen";
  }

  renderRecipes(list, "Simple recipes for everyone.");
}

// Search form
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  showingFavourites = false;
  currentCategory = "All";
  document.querySelectorAll(".category").forEach(button => {
    button.classList.toggle("active", button.dataset.category === "All");
  });
  collectionTitle.textContent = "Search Results";
  searchRecipes(searchInput.value);
});

// Category buttons
document.getElementById("categoryList").addEventListener("click", event => {
  const button = event.target.closest(".category");
  if (!button) return;

  showingFavourites = false;
  currentCategory = button.dataset.category;
  searchInput.value = "";

  document.querySelectorAll(".category").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  showCurrentRecipes();
});

// Recipe card buttons
recipeGrid.addEventListener("click", event => {
  const viewButton = event.target.closest(".view-recipe");
  const saveButton = event.target.closest(".save-recipe");

  if (viewButton) {
    const recipe = recipes.find(item => item.id === Number(viewButton.dataset.id));
    if (recipe) showRecipe(recipe);
  }

  if (saveButton) {
    const id = Number(saveButton.dataset.id);

    if (favourites.includes(id)) {
      favourites = favourites.filter(item => item !== id);
    } else {
      favourites.push(id);
    }

    saveFavourites();

    if (showingFavourites) {
      showCurrentRecipes();
    } else if (searchInput.value.trim()) {
      searchRecipes(searchInput.value);
    } else {
      showCurrentRecipes();
    }
  }
});

// Favourites button
document.getElementById("showFavourites").addEventListener("click", () => {
  showingFavourites = true;
  searchInput.value = "";
  document.querySelectorAll(".category").forEach(button => {
    button.classList.remove("active");
  });
  showCurrentRecipes();
});

// Close recipe window
document.getElementById("closeModal").addEventListener("click", () => {
  recipeModal.classList.remove("open");
  recipeModal.setAttribute("aria-hidden", "true");
});

recipeModal.addEventListener("click", event => {
  if (event.target === recipeModal) {
    recipeModal.classList.remove("open");
    recipeModal.setAttribute("aria-hidden", "true");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    recipeModal.classList.remove("open");
    recipeModal.setAttribute("aria-hidden", "true");
  }
});

// Show all recipes when the website opens
showCurrentRecipes();
