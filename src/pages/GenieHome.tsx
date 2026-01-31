import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { TabNavigation } from '../components/common/TabNavigation';
import { RecipeCard } from '../components/common/RecipeCard';
import { BottomInputBar } from '../components/common/BottomInputBar';
import { usePantry } from '../contexts/PantryContext';
import { getRecommendedRecipes } from '../services/llmService';
import { getDaysUntilExpiry } from '../utils/recipeHelpers';
import './GenieHome.css';

const QUICK_PROMPTS = [
    'How to make French toast',
    'Make something with eggs',
    'I have 15 minutes. What can I cook?',
];

export function GenieHome() {
    const navigate = useNavigate();
    const { items: pantryItems, getExpiringItems } = usePantry();
    const [currentUpdateIndex, setCurrentUpdateIndex] = useState(0);

    const recommendations = getRecommendedRecipes(pantryItems);
    const expiringItems = getExpiringItems(3);

    const getTimeOfDay = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Breakfast';
        if (hour < 17) return 'Lunch';
        return 'Dinner';
    };

    const handlePromptSubmit = (prompt: string) => {
        navigate('/chat', { state: { initialPrompt: prompt } });
    };

    const handleQuickPrompt = (prompt: string) => {
        navigate('/chat', { state: { initialPrompt: prompt } });
    };

    return (
        <div className="genie-home">
            <Header showLogo />
            <TabNavigation />

            <main className="genie-home__content">
                {/* Recommendations Section */}
                <section className="genie-home__section">
                    <div className="genie-home__section-header">
                        <h2 className="genie-home__section-title">{getTimeOfDay()} Recommendations</h2>
                        <button className="genie-home__view-all">View All</button>
                    </div>

                    <div className="genie-home__recipes-grid">
                        {recommendations.slice(0, 4).map(recipe => (
                            <RecipeCard key={recipe.id} recipe={recipe} size="small" />
                        ))}
                    </div>
                </section>

                {/* Updates Carousel */}
                {expiringItems.length > 0 && (
                    <section className="genie-home__updates">
                        <div className="genie-home__update-card">
                            <div className="genie-home__update-content">
                                <span className="genie-home__update-label">Updates</span>
                                <p className="genie-home__update-text">
                                    {expiringItems[currentUpdateIndex]?.name} Expiring{' '}
                                    {getDaysUntilExpiry(expiringItems[currentUpdateIndex]?.expiresAt || '') === 0
                                        ? 'today'
                                        : getDaysUntilExpiry(expiringItems[currentUpdateIndex]?.expiresAt || '') === 1
                                            ? 'tomorrow'
                                            : `in ${getDaysUntilExpiry(expiringItems[currentUpdateIndex]?.expiresAt || '')} days`
                                    }
                                </p>
                            </div>
                            <button
                                className="genie-home__update-action"
                                onClick={() => navigate('/chat', {
                                    state: { initialPrompt: `What can I make with ${expiringItems[currentUpdateIndex]?.name}?` }
                                })}
                            >
                                View Recipes
                            </button>
                        </div>

                        <div className="genie-home__update-dots">
                            {expiringItems.slice(0, 3).map((_, index) => (
                                <button
                                    key={index}
                                    className={`genie-home__dot ${index === currentUpdateIndex ? 'genie-home__dot--active' : ''}`}
                                    onClick={() => setCurrentUpdateIndex(index)}
                                    aria-label={`Update ${index + 1}`}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* Quick Prompts */}
                <section className="genie-home__prompts">
                    {QUICK_PROMPTS.map((prompt, index) => (
                        <button
                            key={index}
                            className="genie-home__prompt-chip"
                            onClick={() => handleQuickPrompt(prompt)}
                        >
                            {prompt}
                        </button>
                    ))}
                </section>
            </main>

            <BottomInputBar
                placeholder="What are in the mood for?"
                onSubmit={handlePromptSubmit}
            />
        </div>
    );
}
