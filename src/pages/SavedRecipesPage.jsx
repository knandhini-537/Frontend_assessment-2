import { Link } from 'react-router-dom';
import { useSavedRecipes } from '../context/SavedRecipesContext';
import FoodCard from '../components/FoodCard';

export default function SavedRecipesPage() {
  const { savedRecipes, unsaveRecipe } = useSavedRecipes();

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-left">
          <h1>Saved Recipes</h1>
          <span className="welcome-user" style={{ fontSize: '1rem' }}>
            {savedRecipes.length} {savedRecipes.length === 1 ? 'recipe' : 'recipes'} saved
          </span>
        </div>
        <div className="header-right">
          <Link to="/" className="link-button" id="backToMenuSavedBtn">
            <span>← Back to Menu</span>
          </Link>
        </div>
      </header>

      {savedRecipes.length > 0 ? (
        <div className="dishes-grid">
          {savedRecipes.map((dish) => (
            <FoodCard 
              key={dish.id} 
              dish={dish} 
              isSavedPage={true} 
              onRemove={unsaveRecipe} 
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No saved recipes yet</h3>
          <p>You haven't bookmarked any recipes. Go back to the menu and save your favorite dishes!</p>
          <Link to="/" className="btn-primary" id="browseMenuBtn">
            Browse Menu
          </Link>
        </div>
      )}
    </div>
  );
}
