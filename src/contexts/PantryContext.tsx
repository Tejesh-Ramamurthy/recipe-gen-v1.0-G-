import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Ingredient, PantryContextType } from '../types';
import { getFromStorage, setToStorage, STORAGE_KEYS } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';
import { getDaysUntilExpiry } from '../utils/recipeHelpers';

const PantryContext = createContext<PantryContextType | undefined>(undefined);

// Sample initial pantry items
const SAMPLE_PANTRY: Ingredient[] = [
    { id: '1', name: 'Rice', quantity: 5, unit: 'kg' },
    { id: '2', name: 'Eggs', quantity: 12, unit: 'nos' },
    { id: '3', name: 'Bread', quantity: 1, unit: 'loaf', expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '4', name: 'Tomatoes', quantity: 500, unit: 'g', expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '5', name: 'Olive Oil', quantity: 500, unit: 'ml' },
    { id: '6', name: 'Sugar', quantity: 1, unit: 'kg' },
    { id: '7', name: 'Cinnamon', quantity: 50, unit: 'g' },
    { id: '8', name: 'Chicken', quantity: 1, unit: 'kg', expiresAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString() },
];

export function PantryProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<Ingredient[]>(() =>
        getFromStorage(STORAGE_KEYS.PANTRY, SAMPLE_PANTRY)
    );

    useEffect(() => {
        setToStorage(STORAGE_KEYS.PANTRY, items);
    }, [items]);

    const addItem = useCallback((item: Omit<Ingredient, 'id'>) => {
        setItems(prev => [...prev, { ...item, id: uuidv4() }]);
    }, []);

    const removeItem = useCallback((id: string) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }, []);

    const updateItem = useCallback((id: string, updates: Partial<Ingredient>) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, ...updates } : item
        ));
    }, []);

    const getExpiringItems = useCallback((days: number = 3) => {
        return items.filter(item => {
            if (!item.expiresAt) return false;
            const daysUntil = getDaysUntilExpiry(item.expiresAt);
            return daysUntil >= 0 && daysUntil <= days;
        });
    }, [items]);

    const hasIngredient = useCallback((name: string) => {
        const lowerName = name.toLowerCase();
        return items.some(item =>
            item.name.toLowerCase().includes(lowerName) ||
            lowerName.includes(item.name.toLowerCase())
        );
    }, [items]);

    const getIngredientMatchPercentage = useCallback((recipeIngredients: { name: string }[]) => {
        if (recipeIngredients.length === 0) return 100;
        const matchedCount = recipeIngredients.filter(ing => hasIngredient(ing.name)).length;
        return Math.round((matchedCount / recipeIngredients.length) * 100);
    }, [hasIngredient]);

    return (
        <PantryContext.Provider value={{
            items,
            addItem,
            removeItem,
            updateItem,
            getExpiringItems,
            hasIngredient,
            getIngredientMatchPercentage,
        }}>
            {children}
        </PantryContext.Provider>
    );
}

export function usePantry() {
    const context = useContext(PantryContext);
    if (!context) {
        throw new Error('usePantry must be used within a PantryProvider');
    }
    return context;
}
