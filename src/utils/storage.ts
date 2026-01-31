// localStorage utility functions

const STORAGE_KEYS = {
    PANTRY: 'recipe-genie-pantry',
    SHOPPING_LIST: 'recipe-genie-shopping-list',
    CHAT_HISTORY: 'recipe-genie-chat-history',
    FAVORITES: 'recipe-genie-favorites',
    LLM_CONFIG: 'recipe-genie-llm-config',
} as const;

export function getFromStorage<T>(key: string, defaultValue: T): T {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch {
        return defaultValue;
    }
}

export function setToStorage<T>(key: string, value: T): void {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
    }
}

export function removeFromStorage(key: string): void {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error('Failed to remove from localStorage:', error);
    }
}

export { STORAGE_KEYS };
