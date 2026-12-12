export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Basil"],
    steps: [
      "Stretch the dough into a round base.",
      "Spread on the tomato sauce and add mozzarella.",
      "Bake until the crust is golden, then top with fresh basil.",
    ],
  },
  {
    id: "veg-biryani",
    title: "Veg Biryani",
    emoji: "🍛",
    minutes: 50,
    difficulty: "Hard",
    cuisine: "Indian",
    ingredients: [
      "Basmati rice",
      "Mixed vegetables",
      "Onion",
      "Biryani masala",
      "Yogurt",
    ],
    steps: [
      "Rinse the rice and cook it until just tender.",
      "Saute onion and vegetables with biryani masala.",
      "Layer the vegetables with rice and cook covered until fragrant.",
    ],
  },
  {
    id: "avocado-toast",
    title: "Avocado Toast",
    emoji: "🥑",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Cafe",
    ingredients: ["Sourdough bread", "Avocado", "Lemon juice", "Chili flakes"],
    steps: [
      "Toast the bread until crisp.",
      "Mash avocado with lemon juice and spread it on the toast.",
      "Finish with chili flakes.",
    ],
  },
  {
    id: "street-tacos",
    title: "Street Tacos",
    emoji: "🌮",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Mexican",
    ingredients: ["Corn tortillas", "Black beans", "Sweet corn", "Salsa", "Lime"],
    steps: [
      "Warm the tortillas in a dry pan.",
      "Fill each tortilla with black beans, corn, and salsa.",
      "Squeeze lime over the tacos and serve.",
    ],
  },
  {
    id: "miso-ramen",
    title: "Miso Ramen",
    emoji: "🍜",
    minutes: 40,
    difficulty: "Medium",
    cuisine: "Japanese",
    ingredients: [
      "Ramen noodles",
      "Miso paste",
      "Vegetable broth",
      "Mushrooms",
      "Scallions",
    ],
    steps: [
      "Simmer the broth with mushrooms until tender.",
      "Stir in the miso paste and cook the noodles separately.",
      "Add noodles to bowls, pour over broth, and top with scallions.",
    ],
  },
  {
    id: "pancakes",
    title: "Fluffy Pancakes",
    emoji: "🥞",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: [
      "All-purpose flour",
      "Milk",
      "Egg",
      "Baking powder",
      "Maple syrup",
    ],
    steps: [
      "Whisk flour, milk, egg, and baking powder into a smooth batter.",
      "Cook small portions in a warm buttered pan until golden on both sides.",
      "Serve warm with maple syrup.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}
