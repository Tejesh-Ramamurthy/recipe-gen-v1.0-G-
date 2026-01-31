import './Checkbox.css';

interface CheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    className?: string;
}

export function Checkbox({ checked, onChange, className = '' }: CheckboxProps) {
    return (
        <div
            className={`checkbox ${checked ? 'checkbox--checked' : ''} ${className}`}
            onClick={() => onChange(!checked)}
        >
            {checked && (
                <svg viewBox="0 0 24 24" className="checkbox__icon">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
            )}
        </div>
    );
}
