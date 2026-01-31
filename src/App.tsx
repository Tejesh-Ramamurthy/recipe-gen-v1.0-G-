import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PantryProvider, usePantry } from './contexts/PantryContext';
import { ShoppingListProvider } from './contexts/ShoppingListContext';
import { ChatProvider } from './contexts/ChatContext';
import { GenieHome } from './pages/GenieHome';
import { GenieChat } from './pages/GenieChat';
import { RecipeDetail } from './pages/RecipeDetail';
import { Pantry } from './pages/Pantry';
import { ShoppingList } from './pages/ShoppingList';

function AppContent() {
  const { items: pantryItems } = usePantry();

  return (
    <ShoppingListProvider>
      <ChatProvider pantryItems={pantryItems}>
        <Routes>
          <Route path="/" element={<GenieHome />} />
          <Route path="/chat" element={<GenieChat />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/pantry" element={<Pantry />} />
          <Route path="/shopping-list" element={<ShoppingList />} />
        </Routes>
      </ChatProvider>
    </ShoppingListProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <PantryProvider>
        <AppContent />
      </PantryProvider>
    </BrowserRouter>
  );
}

export default App;
