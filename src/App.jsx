import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SavedRecipesProvider } from './context/SavedRecipesContext';
import ProtectedRoute from './components/ProtectedRoute';
import SignInPage from './pages/SignInPage';
import MenuPage from './pages/MenuPage';
import FoodDetailPage from './pages/FoodDetailPage';
import SavedRecipesPage from './pages/SavedRecipesPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <SavedRecipesProvider>
        <Routes>
          <Route path="/signin" element={<SignInPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MenuPage />
              </ProtectedRoute>
            }
          />
          <Route path="/menu/:id" element={<FoodDetailPage />} />
          <Route path="/saved-recipes" element={<SavedRecipesPage />} />
          <Route path="/* " element={<NotFoundPage />} />
        </Routes>
      </SavedRecipesProvider>
    </AuthProvider>
  );
}

export default App;
