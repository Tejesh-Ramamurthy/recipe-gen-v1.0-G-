import { Header } from '../components/common/Header';
import { TabNavigation } from '../components/common/TabNavigation';
import { Checkbox } from '../components/common/Checkbox';
import { BottomInputBar } from '../components/common/BottomInputBar';
import { useShoppingList } from '../contexts/ShoppingListContext';
import { usePantry } from '../contexts/PantryContext';
import './ShoppingList.css';

export function ShoppingList() {
    const { items, addItem, toggleBought, clearBoughtItems, moveToPantry } = useShoppingList();
    const { addItem: addToPantry } = usePantry();

    const toBuyItems = items.filter(item => !item.bought);
    const boughtItems = items.filter(item => item.bought);

    const handleAddItem = (name: string, quantity?: number, unit?: string) => {
        addItem({
            name: name.trim(),
            quantity: quantity || 1,
            unit: unit || 'nos',
        });
    };

    const handleMoveToPantry = () => {
        const pantryItems = moveToPantry();
        pantryItems.forEach(item => {
            addToPantry({
                name: item.name,
                quantity: item.quantity,
                unit: item.unit,
            });
        });
    };

    const handleClearBought = () => {
        clearBoughtItems();
    };

    return (
        <div className="shopping-list">
            <Header showLogo />
            <TabNavigation />

            <main className="shopping-list__content">
                {/* To Buy Section */}
                <section className="shopping-list__section">
                    <h2 className="shopping-list__section-title">To Buy</h2>
                    <ul className="shopping-list__items">
                        {toBuyItems.map(item => (
                            <li key={item.id} className="shopping-list__item">
                                <Checkbox
                                    checked={false}
                                    onChange={() => toggleBought(item.id)}
                                />
                                <span className="shopping-list__item-name">{item.name}</span>
                                <span className="shopping-list__item-qty">
                                    {item.quantity} {item.unit}
                                </span>
                            </li>
                        ))}
                    </ul>

                    {toBuyItems.length === 0 && (
                        <p className="shopping-list__empty">No items to buy</p>
                    )}
                </section>

                {/* Already Bought Section */}
                {boughtItems.length > 0 && (
                    <section className="shopping-list__section">
                        <div className="shopping-list__section-header">
                            <h2 className="shopping-list__section-title shopping-list__section-title--italic">
                                Already Bought
                            </h2>
                            <button
                                className="shopping-list__clear"
                                onClick={handleClearBought}
                            >
                                Clear
                            </button>
                        </div>

                        <ul className="shopping-list__items">
                            {boughtItems.map(item => (
                                <li key={item.id} className="shopping-list__item shopping-list__item--bought">
                                    <Checkbox
                                        checked={true}
                                        onChange={() => toggleBought(item.id)}
                                    />
                                    <span className="shopping-list__item-name">{item.name}</span>
                                    <span className="shopping-list__item-qty">
                                        {item.quantity} {item.unit}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <button
                            className="shopping-list__move-pantry"
                            onClick={handleMoveToPantry}
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" className="shopping-list__move-icon">
                                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" />
                                <path d="M7 12h10v2H7z" />
                            </svg>
                            Move to Pantry
                        </button>
                    </section>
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
