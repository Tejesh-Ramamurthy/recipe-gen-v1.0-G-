import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ShoppingItem, ShoppingListContextType, RecipeIngredient, Ingredient } from '../types';
import { getFromStorage, setToStorage, STORAGE_KEYS } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';

const ShoppingListContext = createContext<ShoppingListContextType | undefined>(undefined);

export function ShoppingListProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<ShoppingItem[]>(() =>
        getFromStorage(STORAGE_KEYS.SHOPPING_LIST, [])
    );

    useEffect(() => {
        setToStorage(STORAGE_KEYS.SHOPPING_LIST, items);
    }, [items]);

    const addItem = useCallback((item: Omit<ShoppingItem, 'id' | 'bought'>) => {
        // Check if item already exists
        const exists = items.some(
            existing => existing.name.toLowerCase() === item.name.toLowerCase() && !existing.bought
        );
        if (exists) return;

        setItems(prev => [...prev, { ...item, id: uuidv4(), bought: false }]);
    }, [items]);

    const removeItem = useCallback((id: string) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }, []);

    const toggleBought = useCallback((id: string) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, bought: !item.bought } : item
        ));
    }, []);

    const clearBoughtItems = useCallback(() => {
        setItems(prev => prev.filter(item => !item.bought));
    }, []);

    const moveToPantry = useCallback((): Ingredient[] => {
        const boughtItems = items.filter(item => item.bought);
        const pantryItems: Ingredient[] = boughtItems.map(item => ({
            id: uuidv4(),
            name: item.name,
            quantity: item.quantity,
            unit: item.unit,
        }));

        // Remove bought items from shopping list
        setItems(prev => prev.filter(item => !item.bought));

        return pantryItems;
    }, [items]);

    const addMissingIngredients = useCallback((ingredients: RecipeIngredient[], recipeId: string) => {
        const missingIngredients = ingredients.filter(ing => !ing.inPantry);

        missingIngredients.forEach(ing => {
            const exists = items.some(
                existing => existing.name.toLowerCase() === ing.name.toLowerCase() && !existing.bought
            );
            if (!exists) {
                setItems(prev => [...prev, {
                    id: uuidv4(),
                    name: ing.name,
                    quantity: ing.quantity,
                    unit: ing.unit,
                    bought: false,
                    fromRecipeId: recipeId,
                }]);
            }
        });
    }, [items]);

    return (
        <ShoppingListContext.Provider value={{
            items,
            addItem,
            removeItem,
            toggleBought,
            clearBoughtItems,
            moveToPantry,
            addMissingIngredients,
        }}>
            {children}
        </ShoppingListContext.Provider>
    );
}

export function useShoppingList() {
    const context = useContext(ShoppingListContext);
    if (!context) {
        throw new Error('useShoppingList must be used within a ShoppingListProvider');
    }
    return context;
}
