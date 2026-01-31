import { useState } from 'react';
import './BottomInputBar.css';

interface BottomInputBarProps {
    placeholder: string;
    buttonText?: string;
    onSubmit: (value: string, quantity?: number, unit?: string) => void;
    showMic?: boolean;
    showQuantityUnit?: boolean;
}

const UNIT_OPTIONS = [
    { value: 'kg', label: 'kg' },
    { value: 'g', label: 'g' },
    { value: 'mg', label: 'mg' },
    { value: 'L', label: 'L' },
    { value: 'ml', label: 'ml' },
    { value: 'nos', label: 'nos' },
];

export function BottomInputBar({
    placeholder,
    buttonText,
    onSubmit,
    showMic = true,
    showQuantityUnit = false
}: BottomInputBarProps) {
    const [value, setValue] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('kg');

    const handleSubmit = () => {
        if (value.trim()) {
            const quantityNum = quantity ? parseFloat(quantity) : undefined;
            onSubmit(value.trim(), quantityNum, showQuantityUnit ? unit : undefined);
            setValue('');
            setQuantity('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Only allow numbers and decimal point
        const val = e.target.value.replace(/[^\d.]/g, '');
        // Prevent multiple decimal points
        if ((val.match(/\./g) || []).length <= 1) {
            setQuantity(val);
        }
    };

    return (
        <div className="bottom-input-bar">
            {showQuantityUnit && (
                <div className="bottom-input-bar__quantity-row">
                    <input
                        type="text"
                        inputMode="decimal"
                        className="bottom-input-bar__quantity-input"
                        placeholder="Enter Quantity"
                        value={quantity}
                        onChange={handleQuantityChange}
                        onKeyDown={handleKeyDown}
                    />
                    <div className="bottom-input-bar__unit-select-wrapper">
                        <select
                            className="bottom-input-bar__unit-select"
                            value={unit}
                            onChange={(e) => setUnit(e.target.value)}
                        >
                            {UNIT_OPTIONS.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        <svg className="bottom-input-bar__unit-chevron" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
                        </svg>
                    </div>
                </div>
            )}
            <div className="bottom-input-bar__container">
                <input
                    type="text"
                    className="bottom-input-bar__input"
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                {showMic && (
                    <button className="bottom-input-bar__mic" aria-label="Voice input">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z" />
                        </svg>
                    </button>
                )}
                <button
                    className={`bottom-input-bar__send ${buttonText ? 'bottom-input-bar__send--text' : ''}`}
                    onClick={handleSubmit}
                    aria-label="Send"
                >
                    {buttonText ? (
                        buttonText
                    ) : (
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
}
