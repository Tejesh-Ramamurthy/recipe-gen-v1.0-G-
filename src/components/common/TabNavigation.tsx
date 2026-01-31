import { useNavigate, useLocation } from 'react-router-dom';
import './TabNavigation.css';

const tabs = [
    { id: 'genie', label: 'Genie', path: '/' },
    { id: 'pantry', label: 'Pantry', path: '/pantry' },
    { id: 'shopping', label: 'Shopping List', path: '/shopping-list' },
];

export function TabNavigation() {
    const navigate = useNavigate();
    const location = useLocation();

    const activeTab = tabs.find(tab => tab.path === location.pathname)?.id || 'genie';

    return (
        <nav className="tab-navigation">
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    className={`tab-navigation__tab ${activeTab === tab.id ? 'tab-navigation__tab--active' : ''}`}
                    onClick={() => navigate(tab.path)}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
    );
}
