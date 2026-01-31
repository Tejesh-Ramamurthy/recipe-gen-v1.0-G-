import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { BottomInputBar } from '../components/common/BottomInputBar';
import { useChat } from '../contexts/ChatContext';
import type { Recipe } from '../types';
import './GenieChat.css';

interface RecipeSuggestionProps {
    recipe: Recipe;
    onClick: () => void;
}

function RecipeSuggestion({ recipe, onClick }: RecipeSuggestionProps) {
    const missingCount = recipe.ingredients.filter(i => !i.inPantry).length;
    const substitution = recipe.ingredients.find(i => !i.inPantry && i.substitution);

    return (
        <div className="recipe-suggestion" onClick={onClick}>
            <div className="recipe-suggestion__image-container">
                <img src={recipe.image} alt={recipe.title} className="recipe-suggestion__image" />
                <div className="recipe-suggestion__rating">
                    <svg viewBox="0 0 24 24" className="recipe-suggestion__star">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                    <span>{recipe.rating}/5</span>
                </div>
            </div>
            <div className="recipe-suggestion__info">
                <h3 className="recipe-suggestion__title">{recipe.title}</h3>
                <div className="recipe-suggestion__meta">
                    <svg viewBox="0 0 24 24" className="recipe-suggestion__timer">
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                    <span>{recipe.totalTime} mins</span>
                </div>
                {missingCount > 0 && (
                    <p className="recipe-suggestion__missing">
                        You need {missingCount} more ingredient{missingCount > 1 ? 's' : ''}
                    </p>
                )}
            </div>
            {substitution && (
                <div className="recipe-suggestion__substitution">
                    <p>This recipe uses {substitution.name.toLowerCase()}, you can replace it with {substitution.substitution?.replace('You can replace it with ', '')}.</p>
                </div>
            )}
        </div>
    );
}

export function GenieChat() {
    const navigate = useNavigate();
    const location = useLocation();
    const { messages, isLoading, sendMessage } = useChat();
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const hasInitialized = useRef(false);

    // Handle initial prompt from navigation
    useEffect(() => {
        const initialPrompt = location.state?.initialPrompt;
        if (initialPrompt && !hasInitialized.current) {
            hasInitialized.current = true;
            sendMessage(initialPrompt);
        }
    }, [location.state, sendMessage]);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleBack = () => {
        navigate('/');
    };

    const handleRecipeClick = (recipeId: string) => {
        navigate(`/recipe/${recipeId}`);
    };

    return (
        <div className="genie-chat">
            <Header
                title="Genie"
                showBack
                onBack={handleBack}
            />

            <main className="genie-chat__messages">
                {messages.map(message => (
                    <div
                        key={message.id}
                        className={`genie-chat__message genie-chat__message--${message.type}`}
                    >
                        {message.type === 'user' && (
                            <div className="genie-chat__user-bubble">
                                {message.content}
                            </div>
                        )}

                        {message.type === 'genie' && (
                            <>
                                <div className="genie-chat__genie-bubble">
                                    {message.content}
                                </div>
                                {message.recipe && (
                                    <RecipeSuggestion
                                        recipe={message.recipe}
                                        onClick={() => handleRecipeClick(message.recipe!.id)}
                                    />
                                )}
                            </>
                        )}
                    </div>
                ))}

                {isLoading && (
                    <div className="genie-chat__loading">
                        <div className="genie-chat__loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </main>

            <BottomInputBar
                placeholder="What are in the mood for?"
                onSubmit={sendMessage}
            />
        </div>
    );
}
