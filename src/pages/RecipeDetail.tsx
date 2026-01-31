import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Checkbox } from '../components/common/Checkbox';
import { usePantry } from '../contexts/PantryContext';
import { useShoppingList } from '../contexts/ShoppingListContext';
import { getRecipeById } from '../services/llmService';
import type { Recipe } from '../types';
import './RecipeDetail.css';

export function RecipeDetail() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { items: pantryItems } = usePantry();
    const { addMissingIngredients } = useShoppingList();

    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [servings, setServings] = useState(1);
    const [checkedIngredients, setCheckedIngredients] = useState<Set<string>>(new Set());
    const [activeTab, setActiveTab] = useState<'ingredients' | 'nutrients'>('ingredients');
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        if (id) {
            const foundRecipe = getRecipeById(id, pantryItems);
            if (foundRecipe) {
                setRecipe(foundRecipe);
                setServings(foundRecipe.servings);

                // Pre-check ingredients that are in pantry
                const inPantryIds = new Set(
                    foundRecipe.ingredients
                        .filter(i => i.inPantry)
                        .map(i => i.name)
                );
                setCheckedIngredients(inPantryIds);
            }
        }
    }, [id, pantryItems]);

    if (!recipe) {
        return (
            <div className="recipe-detail">
                <Header showBack onBack={() => navigate(-1)} />
                <div className="recipe-detail__loading">Loading...</div>
            </div>
        );
    }

    const missingCount = recipe.ingredients.filter(i => !i.inPantry).length;

    const handleToggleIngredient = (name: string) => {
        setCheckedIngredients(prev => {
            const next = new Set(prev);
            if (next.has(name)) {
                next.delete(name);
            } else {
                next.add(name);
            }
            return next;
        });
    };

    const handleAddMissingToShoppingList = () => {
        addMissingIngredients(recipe.ingredients, recipe.id);
        // Show feedback
        alert('Missing ingredients added to shopping list!');
    };

    const adjustServings = (delta: number) => {
        setServings(prev => Math.max(1, prev + delta));
    };

    const getAdjustedQuantity = (quantity: number) => {
        const ratio = servings / recipe.servings;
        return Math.round(quantity * ratio * 10) / 10;
    };

    return (
        <div className="recipe-detail">
            <Header
                title={recipe.title}
                showBack
                showFavorite
                isFavorite={isFavorite}
                onBack={() => navigate(-1)}
                onFavoriteToggle={() => setIsFavorite(!isFavorite)}
            />

            <div className="recipe-detail__scrollable">
                <div className="recipe-detail__hero">
                    <img src={recipe.image} alt={recipe.title} className="recipe-detail__image" />
                </div>

                <main className="recipe-detail__content">
                    <div className="recipe-detail__header">
                        <h1 className="recipe-detail__title">{recipe.title}</h1>
                        {missingCount > 0 && (
                            <p className="recipe-detail__missing">
                                You need {missingCount} more ingredient{missingCount > 1 ? 's' : ''}
                            </p>
                        )}
                    </div>

                    <div className="recipe-detail__times">
                        <div className="recipe-detail__time-row">
                            <span className="recipe-detail__time-label">Total Cooking time</span>
                            <span className="recipe-detail__time-value">{recipe.totalTime} mins</span>
                        </div>
                        <div className="recipe-detail__time-row">
                            <span className="recipe-detail__time-label">Prep time</span>
                            <span className="recipe-detail__time-value">{recipe.prepTime} mins</span>
                        </div>
                        <div className="recipe-detail__time-row">
                            <span className="recipe-detail__time-label">Cooking time</span>
                            <span className="recipe-detail__time-value">{recipe.cookTime} mins</span>
                        </div>
                    </div>

                    <div className="recipe-detail__servings">
                        <span className="recipe-detail__servings-label">Servings</span>
                        <div className="recipe-detail__servings-control">
                            <button
                                className="recipe-detail__servings-btn"
                                onClick={() => adjustServings(1)}
                            >
                                +
                            </button>
                            <span className="recipe-detail__servings-value">{servings}</span>
                            <button
                                className="recipe-detail__servings-btn"
                                onClick={() => adjustServings(-1)}
                            >
                                −
                            </button>
                        </div>
                    </div>

                    <div className="recipe-detail__tabs">
                        <button
                            className={`recipe-detail__tab ${activeTab === 'ingredients' ? 'recipe-detail__tab--active' : ''}`}
                            onClick={() => setActiveTab('ingredients')}
                        >
                            Ingredients
                        </button>
                        <button
                            className={`recipe-detail__tab ${activeTab === 'nutrients' ? 'recipe-detail__tab--active' : ''}`}
                            onClick={() => setActiveTab('nutrients')}
                        >
                            Nutrients
                        </button>
                    </div>

                    {activeTab === 'ingredients' && (
                        <ul className="recipe-detail__ingredients">
                            {recipe.ingredients.map((ingredient, index) => (
                                <li key={index} className="recipe-detail__ingredient">
                                    <Checkbox
                                        checked={checkedIngredients.has(ingredient.name)}
                                        onChange={() => handleToggleIngredient(ingredient.name)}
                                    />
                                    <div className="recipe-detail__ingredient-info">
                                        <span className={`recipe-detail__ingredient-name ${!ingredient.inPantry ? 'recipe-detail__ingredient-name--missing' : ''}`}>
                                            {ingredient.name}
                                        </span>
                                        {ingredient.substitution && !ingredient.inPantry && (
                                            <span className="recipe-detail__substitution">
                                                {ingredient.substitution}
                                            </span>
                                        )}
                                    </div>
                                    <span className="recipe-detail__ingredient-qty">
                                        {getAdjustedQuantity(ingredient.quantity)} {ingredient.unit}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}

                    {activeTab === 'nutrients' && (
                        <div className="recipe-detail__nutrients">
                            <p className="recipe-detail__nutrients-placeholder">
                                Nutritional information coming soon...
                            </p>
                        </div>
                    )}

                    {missingCount > 0 && (
                        <button
                            className="recipe-detail__add-missing"
                            onClick={handleAddMissingToShoppingList}
                        >
                            Add Missing Ingredients to Shopping List
                        </button>
                    )}
                </main>
            </div>
        </div>
    );
}
