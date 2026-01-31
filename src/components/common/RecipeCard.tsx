import { useNavigate } from 'react-router-dom';
import type { Recipe } from '../../types';
import './RecipeCard.css';

interface RecipeCardProps {
    recipe: Recipe;
    size?: 'small' | 'large';
}

export function RecipeCard({ recipe, size = 'small' }: RecipeCardProps) {
    const navigate = useNavigate();

    return (
        <div
            className={`recipe-card recipe-card--${size}`}
            onClick={() => navigate(`/recipe/${recipe.id}`)}
        >
            <div className="recipe-card__image-container">
                <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="recipe-card__image"
                />
                {recipe.rating && (
                    <div className="recipe-card__rating">
                        <svg viewBox="0 0 24 24" className="recipe-card__star">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                        <span>{recipe.rating}/5</span>
                    </div>
                )}
            </div>
            <h3 className="recipe-card__title">{recipe.title}</h3>
        </div>
    );
}
