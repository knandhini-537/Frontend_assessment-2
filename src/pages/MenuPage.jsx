import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSavedRecipes } from '../context/SavedRecipesContext';
import { filterMenuItems } from '../data/menuData';
import FoodCard from '../components/FoodCard';

export default function MenuPage() {
  const { user, logout } = useAuth();
  const { savedRecipes } = useSavedRecipes();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDiet, setSelectedDiet] = useState('all');
  const [tempSearchInput, setTempSearchInput] = useState('');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setAppliedSearchQuery(tempSearchInput);
  };

  const filteredDishes = filterMenuItems({
    category: selectedCategory,
    diet: selectedDiet,
    name: appliedSearchQuery,
  });

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'starter', label: 'Starter' },
    { id: 'main', label: 'Main' },
    { id: 'sides', label: 'Sides' },
    { id: 'desert', label: 'Desert' },
  ];

  const diets = [
    { id: 'all', label: 'All' },
    { id: 'veg', label: 'Veg' },
    { id: 'nonveg', label: 'Non-Veg' },
  ];

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-left">
          <h1>Party Menu</h1>
          {user && (
            <span className="welcome-user">
              Welcome, {user.name}
            </span>
          )}
        </div>
        <div className="header-right">
          <Link to="/saved-recipes" className="link-button" id="savedRecipesLink">
            <span>Saved Recipes</span>
            {savedRecipes.length > 0 && (
              <span className="saved-recipes-badge">{savedRecipes.length}</span>
            )}
          </Link>
          <button 
            type="button" 
            className="btn-outline" 
            id="logoutBtn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      <section className="filter-bar">
        <div className="filter-row">
          <span className="filter-label">Category</span>
          <div className="chips-container">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-chip ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-row">
          <span className="filter-label">Diet</span>
          <div className="chips-container">
            {diets.map((diet) => (
              <button
                key={diet.id}
                type="button"
                className={`filter-chip ${selectedDiet === diet.id ? 'active' : ''}`}
                onClick={() => setSelectedDiet(diet.id)}
              >
                {diet.id === 'veg' && '🌿 '}
                {diet.id === 'nonveg' && '🍖 '}
                {diet.label}
              </button>
            ))}
          </div>
        </div>

        <form className="search-container" onSubmit={handleSearchSubmit}>
          <div className="search-input-wrapper">
            <input
              type="text"
              className="search-input"
              value={tempSearchInput}
              onChange={(e) => setTempSearchInput(e.target.value)}
              placeholder="Search by name (e.g. chicken)"
            />
          </div>
          <button type="submit" className="btn-primary" id="searchBtn">
            Search
          </button>
        </form>
      </section>

      <div className="results-header">
        <span className="results-count">
          {filteredDishes.length} {filteredDishes.length === 1 ? 'item' : 'items'} found
        </span>
      </div>

      {filteredDishes.length > 0 ? (
        <div className="dishes-grid">
          {filteredDishes.map((dish) => (
            <FoodCard key={dish.id} dish={dish} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No dishes found</h3>
          <p>We couldn't find any dishes matching your filters. Try resetting or using different keywords.</p>
          <button 
            type="button" 
            className="btn-outline"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedDiet('all');
              setTempSearchInput('');
              setAppliedSearchQuery('');
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
