import type { Recipe, Ingredient, LLMConfig, RecipeIngredient } from '../types';
import { getFromStorage, setToStorage, STORAGE_KEYS } from '../utils/storage';

// Sample recipes for demo mode (when no API key is configured)
const SAMPLE_RECIPES: Recipe[] = [
    {
        id: '1',
        title: 'French Toast',
        image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400',
        rating: 4.5,
        totalTime: 20,
        prepTime: 10,
        cookTime: 10,
        servings: 2,
        ingredients: [
            { name: 'Bread', quantity: 6, unit: 'slices', inPantry: true },
            { name: 'Eggs', quantity: 2, unit: 'nos', inPantry: true },
            { name: 'Milk', quantity: 0.5, unit: 'liter', inPantry: false, substitution: 'You can replace it with Soy or Almond milk' },
            { name: 'Sugar', quantity: 2, unit: 'tbsp', inPantry: true },
            { name: 'Cinnamon', quantity: 1, unit: 'tsp', inPantry: true },
            { name: 'Butter', quantity: 2, unit: 'tbsp', inPantry: false },
        ],
        preparationSteps: [
            'Crack eggs into a shallow bowl',
            'Add milk, sugar, and cinnamon to eggs',
            'Whisk until well combined',
            'Slice bread if not pre-sliced',
        ],
        cookingSteps: [
            'Heat butter in a non-stick pan over medium heat',
            'Dip bread slices in egg mixture, coating both sides',
            'Place in pan and cook for 2-3 minutes per side until golden',
            'Serve with maple syrup, fresh fruits, or powdered sugar',
        ],
    },
    {
        id: '2',
        title: 'Chicken Tikka Masala',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
        rating: 4.8,
        totalTime: 45,
        prepTime: 15,
        cookTime: 30,
        servings: 4,
        ingredients: [
            { name: 'Chicken', quantity: 500, unit: 'g', inPantry: true },
            { name: 'Tomatoes', quantity: 400, unit: 'g', inPantry: true },
            { name: 'Yogurt', quantity: 200, unit: 'ml', inPantry: false },
            { name: 'Onion', quantity: 2, unit: 'nos', inPantry: false },
            { name: 'Garlic', quantity: 4, unit: 'cloves', inPantry: false },
            { name: 'Ginger', quantity: 1, unit: 'inch', inPantry: false },
            { name: 'Garam Masala', quantity: 2, unit: 'tsp', inPantry: false },
            { name: 'Rice', quantity: 2, unit: 'cups', inPantry: true },
        ],
        preparationSteps: [
            'Cut chicken into bite-sized pieces',
            'Marinate with yogurt and spices for 30 minutes',
            'Dice onions, mince garlic and ginger',
            'Blend tomatoes into a puree',
        ],
        cookingSteps: [
            'Grill or pan-fry marinated chicken until charred',
            'Sauté onions until golden, add garlic and ginger',
            'Add tomato puree and simmer for 15 minutes',
            'Add grilled chicken and cream, simmer for 10 more minutes',
            'Serve with basmati rice',
        ],
    },
    {
        id: '3',
        title: 'Roast Chicken with Lemon and Rosemary',
        image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400',
        rating: 4.7,
        totalTime: 90,
        prepTime: 20,
        cookTime: 70,
        servings: 4,
        ingredients: [
            { name: 'Chicken', quantity: 1, unit: 'whole', inPantry: true },
            { name: 'Lemon', quantity: 2, unit: 'nos', inPantry: false },
            { name: 'Rosemary', quantity: 4, unit: 'sprigs', inPantry: false },
            { name: 'Garlic', quantity: 6, unit: 'cloves', inPantry: false },
            { name: 'Olive Oil', quantity: 3, unit: 'tbsp', inPantry: true },
            { name: 'Butter', quantity: 50, unit: 'g', inPantry: false },
        ],
        preparationSteps: [
            'Preheat oven to 425°F (220°C)',
            'Pat chicken dry with paper towels',
            'Mix softened butter with minced garlic and rosemary',
            'Zest and juice the lemons',
        ],
        cookingSteps: [
            'Rub butter mixture under and over the chicken skin',
            'Stuff cavity with lemon halves and rosemary',
            'Roast for 60-70 minutes until internal temp reaches 165°F',
            'Let rest for 10 minutes before carving',
        ],
    },
    {
        id: '4',
        title: 'Chicken Alfredo',
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400',
        rating: 4.6,
        totalTime: 35,
        prepTime: 10,
        cookTime: 25,
        servings: 4,
        ingredients: [
            { name: 'Chicken', quantity: 400, unit: 'g', inPantry: true },
            { name: 'Pasta', quantity: 400, unit: 'g', inPantry: false },
            { name: 'Heavy Cream', quantity: 300, unit: 'ml', inPantry: false },
            { name: 'Parmesan', quantity: 100, unit: 'g', inPantry: false },
            { name: 'Garlic', quantity: 3, unit: 'cloves', inPantry: false },
            { name: 'Butter', quantity: 2, unit: 'tbsp', inPantry: false },
        ],
        preparationSteps: [
            'Slice chicken into strips',
            'Mince garlic',
            'Grate parmesan cheese',
            'Cook pasta according to package directions',
        ],
        cookingSteps: [
            'Cook chicken in butter until golden',
            'Add garlic and sauté for 1 minute',
            'Pour in cream and bring to simmer',
            'Add parmesan and stir until melted',
            'Toss with pasta and serve',
        ],
    },
    {
        id: '5',
        title: 'Chicken Stir-Fry',
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400',
        rating: 4.4,
        totalTime: 25,
        prepTime: 10,
        cookTime: 15,
        servings: 3,
        ingredients: [
            { name: 'Chicken', quantity: 400, unit: 'g', inPantry: true },
            { name: 'Bell Peppers', quantity: 2, unit: 'nos', inPantry: false },
            { name: 'Soy Sauce', quantity: 3, unit: 'tbsp', inPantry: false },
            { name: 'Ginger', quantity: 1, unit: 'tbsp', inPantry: false },
            { name: 'Garlic', quantity: 3, unit: 'cloves', inPantry: false },
            { name: 'Rice', quantity: 2, unit: 'cups', inPantry: true },
        ],
        preparationSteps: [
            'Slice chicken into thin strips',
            'Cut bell peppers into strips',
            'Mince garlic and ginger',
            'Mix soy sauce with a little water',
        ],
        cookingSteps: [
            'Heat wok over high heat with oil',
            'Stir-fry chicken until cooked through',
            'Add vegetables and cook for 2-3 minutes',
            'Add sauce and toss everything together',
            'Serve over steamed rice',
        ],
    },
];

interface LLMResponse {
    message: string;
    recipe?: Recipe;
}

export function getLLMConfig(): LLMConfig | null {
    return getFromStorage<LLMConfig | null>(STORAGE_KEYS.LLM_CONFIG, null);
}

export function setLLMConfig(config: LLMConfig): void {
    setToStorage(STORAGE_KEYS.LLM_CONFIG, config);
}

function markIngredientsWithPantry(recipe: Recipe, pantryItems: Ingredient[]): Recipe {
    const pantryNames = pantryItems.map(item => item.name.toLowerCase());

    const updatedIngredients: RecipeIngredient[] = recipe.ingredients.map(ing => ({
        ...ing,
        inPantry: pantryNames.some(pantryName =>
            pantryName.includes(ing.name.toLowerCase()) ||
            ing.name.toLowerCase().includes(pantryName)
        )
    }));

    return {
        ...recipe,
        ingredients: updatedIngredients,
    };
}

export async function generateRecipeFromLLM(
    userMessage: string,
    pantryItems: Ingredient[]
): Promise<LLMResponse> {
    const config = getLLMConfig();

    // If no API key, use sample recipes (demo mode)
    if (!config?.apiKey) {
        return generateDemoResponse(userMessage, pantryItems);
    }

    // Real LLM API call would go here
    // For now, fall back to demo mode
    return generateDemoResponse(userMessage, pantryItems);
}

function generateDemoResponse(userMessage: string, pantryItems: Ingredient[]): LLMResponse {
    const lowerMessage = userMessage.toLowerCase();

    // Find a matching recipe based on keywords
    let matchedRecipe: Recipe | undefined;

    if (lowerMessage.includes('french toast') || lowerMessage.includes('toast') || lowerMessage.includes('breakfast')) {
        matchedRecipe = SAMPLE_RECIPES[0];
    } else if (lowerMessage.includes('tikka') || lowerMessage.includes('masala') || lowerMessage.includes('indian')) {
        matchedRecipe = SAMPLE_RECIPES[1];
    } else if (lowerMessage.includes('roast') || lowerMessage.includes('lemon') || lowerMessage.includes('rosemary')) {
        matchedRecipe = SAMPLE_RECIPES[2];
    } else if (lowerMessage.includes('alfredo') || lowerMessage.includes('pasta') || lowerMessage.includes('cream')) {
        matchedRecipe = SAMPLE_RECIPES[3];
    } else if (lowerMessage.includes('stir') || lowerMessage.includes('fry') || lowerMessage.includes('quick')) {
        matchedRecipe = SAMPLE_RECIPES[4];
    } else if (lowerMessage.includes('chicken')) {
        // Pick a random chicken recipe
        const chickenRecipes = SAMPLE_RECIPES.filter(r => r.title.toLowerCase().includes('chicken'));
        matchedRecipe = chickenRecipes[Math.floor(Math.random() * chickenRecipes.length)];
    } else if (lowerMessage.includes('egg') || lowerMessage.includes('eggs')) {
        matchedRecipe = SAMPLE_RECIPES[0]; // French toast uses eggs
    } else {
        // Return a random recipe
        matchedRecipe = SAMPLE_RECIPES[Math.floor(Math.random() * SAMPLE_RECIPES.length)];
    }

    // Mark ingredients with pantry status
    const recipeWithPantryStatus = markIngredientsWithPantry(matchedRecipe, pantryItems);

    // Count missing ingredients
    const missingCount = recipeWithPantryStatus.ingredients.filter(i => !i.inPantry).length;

    let message = `That's a great choice for ${getTimeOfDay()}! Here's a recipe for ${recipeWithPantryStatus.title}.`;

    if (missingCount > 0) {
        message = `That is a Great choice for the ${getTimeOfDay()}. Here are some of the recipes for ${matchedRecipe.title.toLowerCase()}.`;
    }

    return {
        message,
        recipe: recipeWithPantryStatus,
    };
}

function getTimeOfDay(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'breakfast';
    if (hour < 17) return 'lunch';
    return 'dinner';
}

export function getRecommendedRecipes(pantryItems: Ingredient[]): Recipe[] {
    // Get recipes where pantry covers >= 60% of ingredients
    return SAMPLE_RECIPES
        .map(recipe => markIngredientsWithPantry(recipe, pantryItems))
        .filter(recipe => {
            const matchPercentage = (recipe.ingredients.filter(i => i.inPantry).length / recipe.ingredients.length) * 100;
            return matchPercentage >= 40; // Lowered threshold for demo
        })
        .slice(0, 4);
}

export function getRecipeById(id: string, pantryItems: Ingredient[]): Recipe | undefined {
    const recipe = SAMPLE_RECIPES.find(r => r.id === id);
    if (recipe) {
        return markIngredientsWithPantry(recipe, pantryItems);
    }
    return undefined;
}
