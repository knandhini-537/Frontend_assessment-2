import { useNavigate } from 'react-router-dom';

export default function FoodCard({ dish, isSavedPage = false, onRemove }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/menu/${dish.id}`);
  };

  const handleRemoveClick = (e) => {
    e.stopPropagation();
    if (onRemove) {
      onRemove(dish.id);
    }
  };

  return (
    <div className="food-card" onClick={handleCardClick}>
      <div className="card-image-container">
        <img src={dish.image} alt={dish.name} className="card-image" loading="lazy" />
        <span className={`badge-diet ${dish.isVeg ? 'veg' : 'non-veg'}`}>
          {dish.isVeg ? 'VEG' : 'NON-VEG'}
        </span>
      </div>
      <div className="card-body">
        <span className="card-category">{dish.category}</span>
        <h3 className="card-name">{dish.name}</h3>
        <p className="card-description">{dish.description}</p>
        
        <div className="card-footer">
          <span className="card-servings">{dish.servings}</span>
          {isSavedPage && (
            <button 
              type="button" 
              className="btn-remove-saved" 
              onClick={handleRemoveClick}
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
