// Core data types for Recipe Genie App

export interface Ingredient {
    id: string;
    name: string;
    quantity: number;
    unit: string;
    expiresAt?: string; // ISO date string
}

export interface RecipeIngredient {
    name: string;
    quantity: number;
    unit: string;
    inPantry: boolean;
    substitution?: string;
}

export interface Recipe {
    id: string;
    title: string;
    image: string;
    rating: number;
    totalTime: number;
    prepTime: number;
    cookTime: number;
    servings: number;
    ingredients: RecipeIngredient[];
    preparationSteps: string[];
    cookingSteps: string[];
    isFavorite?: boolean;
}

export interface ChatMessage {
    id: string;
    type: 'user' | 'genie';
    content: string;
    recipe?: Recipe;
    timestamp: string; // ISO date string
}

export interface ShoppingItem {
    id: string;
    name: string;
    quantity: number;
    unit: string;
    bought: boolean;
    fromRecipeId?: string;
}

export interface PantryContextType {
    items: Ingredient[];
    addItem: (item: Omit<Ingredient, 'id'>) => void;
    removeItem: (id: string) => void;
    updateItem: (id: string, updates: Partial<Ingredient>) => void;
    getExpiringItems: (days?: number) => Ingredient[];
    hasIngredient: (name: string) => boolean;
    getIngredientMatchPercentage: (recipeIngredients: RecipeIngredient[]) => number;
}

export interface ShoppingListContextType {
    items: ShoppingItem[];
    addItem: (item: Omit<ShoppingItem, 'id' | 'bought'>) => void;
    removeItem: (id: string) => void;
    toggleBought: (id: string) => void;
    clearBoughtItems: () => void;
    moveToPantry: () => Ingredient[];
    addMissingIngredients: (ingredients: RecipeIngredient[], recipeId: string) => void;
}

export interface ChatContextType {
    messages: ChatMessage[];
    isLoading: boolean;
    sendMessage: (content: string) => Promise<void>;
    clearChat: () => void;
}

export interface LLMConfig {
    apiKey: string;
    provider: 'openai' | 'gemini';
    model?: string;
}
