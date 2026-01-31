import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ChatMessage, ChatContextType, Ingredient } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { generateRecipeFromLLM } from '../services/llmService';

const ChatContext = createContext<ChatContextType | undefined>(undefined);

interface ChatProviderProps {
    children: React.ReactNode;
    pantryItems: Ingredient[];
}

export function ChatProvider({ children, pantryItems }: ChatProviderProps) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = useCallback(async (content: string) => {
        // Add user message
        const userMessage: ChatMessage = {
            id: uuidv4(),
            type: 'user',
            content,
            timestamp: new Date().toISOString(),
        };
        setMessages(prev => [...prev, userMessage]);

        setIsLoading(true);

        try {
            // Call LLM service
            const response = await generateRecipeFromLLM(content, pantryItems);

            // Add genie response
            const genieMessage: ChatMessage = {
                id: uuidv4(),
                type: 'genie',
                content: response.message,
                recipe: response.recipe,
                timestamp: new Date().toISOString(),
            };
            setMessages(prev => [...prev, genieMessage]);
        } catch (error) {
            // Add error message
            const errorMessage: ChatMessage = {
                id: uuidv4(),
                type: 'genie',
                content: "I'm sorry, I couldn't process that request. Please try again.",
                timestamp: new Date().toISOString(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [pantryItems]);

    const clearChat = useCallback(() => {
        setMessages([]);
    }, []);

    return (
        <ChatContext.Provider value={{
            messages,
            isLoading,
            sendMessage,
            clearChat,
        }}>
            {children}
        </ChatContext.Provider>
    );
}

export function useChat() {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
}
