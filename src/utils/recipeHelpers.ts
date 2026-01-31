// Recipe helper utilities
import type { RecipeIngredient, Ingredient } from '../types';

/**
 * Calculate what percentage of recipe ingredients are in the pantry
 */
export function calculateIngredientMatch(
    recipeIngredients: RecipeIngredient[],
    pantryItems: Ingredient[]
): number {
    if (recipeIngredients.length === 0) return 100;

    const pantryNames = pantryItems.map(item => item.name.toLowerCase());
    const matchedCount = recipeIngredients.filter(ingredient =>
        pantryNames.some(pantryName =>
            pantryName.includes(ingredient.name.toLowerCase()) ||
            ingredient.name.toLowerCase().includes(pantryName)
        )
    ).length;

    return Math.round((matchedCount / recipeIngredients.length) * 100);
}

/**
 * Get missing ingredients from a recipe
 */
export function getMissingIngredients(
    recipeIngredients: RecipeIngredient[],
    pantryItems: Ingredient[]
): RecipeIngredient[] {
    const pantryNames = pantryItems.map(item => item.name.toLowerCase());

    return recipeIngredients.filter(ingredient =>
        !pantryNames.some(pantryName =>
            pantryName.includes(ingredient.name.toLowerCase()) ||
            ingredient.name.toLowerCase().includes(pantryName)
        )
    );
}

/**
 * Mark ingredients as in/not in pantry
 */
export function markPantryStatus(
    recipeIngredients: RecipeIngredient[],
    pantryItems: Ingredient[]
): RecipeIngredient[] {
    const pantryNames = pantryItems.map(item => item.name.toLowerCase());

    return recipeIngredients.map(ingredient => ({
        ...ingredient,
        inPantry: pantryNames.some(pantryName =>
            pantryName.includes(ingredient.name.toLowerCase()) ||
            ingredient.name.toLowerCase().includes(pantryName)
        )
    }));
}

/**
 * Format time in minutes to readable string
 */
export function formatTime(minutes: number): string {
    if (minutes < 60) {
        return `${minutes} mins`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) {
        return `${hours} hr${hours > 1 ? 's' : ''}`;
    }
    return `${hours} hr${hours > 1 ? 's' : ''} ${mins} mins`;
}

/**
 * Get days until expiration
 */
export function getDaysUntilExpiry(expiryDate: string): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0);
    const diffTime = expiry.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
