import './Header.css';

interface HeaderProps {
    showLogo?: boolean;
    title?: string;
    showBack?: boolean;
    showFavorite?: boolean;
    isFavorite?: boolean;
    onBack?: () => void;
    onFavoriteToggle?: () => void;
}

export function Header({
    showLogo = false,
    title,
    showBack = false,
    showFavorite = false,
    isFavorite = false,
    onBack,
    onFavoriteToggle,
}: HeaderProps) {
    return (
        <header className="header">
            <div className="header__left">
                {showBack && (
                    <button className="header__back" onClick={onBack} aria-label="Go back">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                        </svg>
                    </button>
                )}
                {showLogo && <span className="header__logo">Genie</span>}
                {title && <h1 className="header__title">{title}</h1>}
            </div>

            <div className="header__right">
                {showFavorite && (
                    <button
                        className={`header__favorite ${isFavorite ? 'header__favorite--active' : ''}`}
                        onClick={onFavoriteToggle}
                        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        <svg viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                    </button>
                )}
                {showLogo && (
                    <>
                        <button className="header__icon" aria-label="Favorites">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                        </button>
                        <div className="header__theme-toggle">
                            <div className="header__theme-toggle-thumb"></div>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
