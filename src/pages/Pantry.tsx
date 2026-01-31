import { useNavigate } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { TabNavigation } from '../components/common/TabNavigation';
import { Checkbox } from '../components/common/Checkbox';
import { BottomInputBar } from '../components/common/BottomInputBar';
import { usePantry } from '../contexts/PantryContext';
import { getDaysUntilExpiry } from '../utils/recipeHelpers';
import './Pantry.css';

export function Pantry() {
    const navigate = useNavigate();
    const { items, addItem, removeItem } = usePantry();

    const handleAddItem = (name: string, quantity?: number, unit?: string) => {
        addItem({
            name: name.trim(),
            quantity: quantity || 1,
            unit: unit || 'nos',
        });
    };

    const handleFindRecipe = (ingredientName: string) => {
        navigate('/chat', {
            state: { initialPrompt: `What can I make with ${ingredientName}?` }
        });
    };

    return (
        <div className="pantry">
            <Header showLogo />
            <TabNavigation />

            <main className="pantry__content">
                <ul className="pantry__list">
                    {items.map(item => {
                        const daysUntilExpiry = item.expiresAt ? getDaysUntilExpiry(item.expiresAt) : null;
                        const isExpiringSoon = daysUntilExpiry !== null && daysUntilExpiry <= 3;

                        return (
                            <li key={item.id} className="pantry__item">
                                <div className="pantry__item-main">
                                    <Checkbox
                                        checked={false}
                                        onChange={() => removeItem(item.id)}
                                    />
                                    <div className="pantry__item-info">
                                        <span className="pantry__item-name">{item.name}</span>
                                        {isExpiringSoon && (
                                            <span className="pantry__item-expiry">
                                                Expiring in {daysUntilExpiry} day{daysUntilExpiry !== 1 ? 's' : ''}
                                            </span>
                                        )}
                                    </div>
                                    <span className="pantry__item-qty">
                                        {item.quantity} {item.unit}
                                    </span>
                                </div>

                                {isExpiringSoon && (
                                    <button
                                        className="pantry__find-recipe"
                                        onClick={() => handleFindRecipe(item.name)}
                                    >
                                        View Recipe for this ingredient
                                    </button>
                                )}
                            </li>
                        );
                    })}
                </ul>

                {items.length === 0 && (
                    <div className="pantry__empty">
                        <p>Your pantry is empty. Add some ingredients!</p>
                    </div>
                )}
            </main>

            <BottomInputBar
                placeholder="Add items"
                buttonText="Add"
                onSubmit={handleAddItem}
                showQuantityUnit={true}
            />
        </div>
    );
}
