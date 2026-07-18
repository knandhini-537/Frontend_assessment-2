import { createContext, useContext, useState } from 'react';

const SavedRecipesContext = createContext(null);

export function SavedRecipesProvider({ children }) {
  const [savedRecipes, setSavedRecipes] = useState(() => {
    const saved = localStorage.getItem('party_menu_saved_recipes');
    return saved ? JSON.parse(saved) : [];
  });

  const saveRecipe = (recipe) => {
    if (!recipe) return;
    setSavedRecipes((prev) => {
      const alreadySaved = prev.some((item) => String(item.id) === String(recipe.id));
      if (alreadySaved) return prev;
      const updated = [...prev, recipe];
      localStorage.setItem('party_menu_saved_recipes', JSON.stringify(updated));
      return updated;
    });
  };

  const unsaveRecipe = (recipeId) => {
    setSavedRecipes((prev) => {
      const updated = prev.filter((item) => String(item.id) !== String(recipeId));
      localStorage.setItem('party_menu_saved_recipes', JSON.stringify(updated));
      return updated;
    });
  };

  const isSaved = (recipeId) => {
    return savedRecipes.some((item) => String(item.id) === String(recipeId));
  };

  return (
    <SavedRecipesContext.Provider value={{ savedRecipes, saveRecipe, unsaveRecipe, isSaved }}>
      {children}
    </SavedRecipesContext.Provider>
  );
}

export function useSavedRecipes() {
  const context = useContext(SavedRecipesContext);
  if (!context) {
    throw new Error('useSavedRecipes must be used within a SavedRecipesProvider');
  }
  return context;
}
