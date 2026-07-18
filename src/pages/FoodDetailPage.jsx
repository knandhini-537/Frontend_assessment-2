import { useParams, Link } from 'react-router-dom';
import { useSavedRecipes } from '../context/SavedRecipesContext';
import { getMenuItemById } from '../data/menuData';

export default function FoodDetailPage() {
  const { id } = useParams();
  const { isSaved, saveRecipe, unsaveRecipe } = useSavedRecipes();

  const dish = getMenuItemById(id);

  if (!dish) {
    return (
      <div className="app-container">
        <div className="empty-state" style={{ margin: '80px 0' }}>
          <h3>Recipe Not Found</h3>
          <p>The dish you are looking for does not exist in our menu database.</p>
          <Link to="/" className="btn-primary">
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  const saved = isSaved(dish.id);

  const handleToggleSave = () => {
    if (saved) {
      unsaveRecipe(dish.id);
    } else {
      saveRecipe(dish);
    }
  };

  return (
    <div className="app-container">
      <div className="detail-header">
        <Link to="/" className="link-button" id="backToMenuBtn">
          <span>← Back to Menu</span>
        </Link>
        <div className="detail-actions">
          <Link to="/saved-recipes" className="link-button" id="savedRecipesDetailLink">
            <span>Saved Recipes</span>
          </Link>
          <button
            type="button"
            className={`btn-primary ${saved ? 'saved-active' : ''}`}
            onClick={handleToggleSave}
            id="saveRecipeBtn"
            style={saved ? { backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border)', color: 'var(--text-secondary)', boxShadow: 'none' } : {}}
          >
            {saved ? 'Saved' : 'Save Recipe'}
          </button>
        </div>
      </div>

      <div className="detail-content-grid">
        <div className="detail-image-container">
          <img src={dish.image} alt={dish.name} className="detail-image" />
        </div>

        <div className="detail-info">
          <div className="detail-badges">
            <span className="badge-static category">{dish.category}</span>
            <span className={`badge-static ${dish.isVeg ? 'diet-veg' : 'diet-nonveg'}`}>
              {dish.isVeg ? 'VEG' : 'NON-VEG'}
            </span>
          </div>

          <h2 className="detail-name">{dish.name}</h2>
          <div className="detail-servings">{dish.servings}</div>
          <p className="detail-desc">{dish.fullDescription || dish.description}</p>
        </div>
      </div>

      {dish.ingredients && dish.ingredients.length > 0 && (
        <section className="ingredients-section">
          <h3>Ingredients</h3>
          <div className="ingredients-list">
            {dish.ingredients.map((ing, idx) => (
              <div key={idx} className="ingredient-row">
                <span className="ingredient-name">{ing.name}</span>
                <span className="ingredient-qty">{ing.quantity}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
