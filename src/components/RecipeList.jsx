import React from "react";
import RecipeCard from "./RecipeCard";
import "./RecipeList.css";

function RecipeList({ recipes, toggleFavorite, favorites, isFavoriteList }) {
  if (!recipes || recipes.length === 0) {
    return (
      <p className="no-results">
        {isFavoriteList ? "No saved recipes yet." : "No recipes found."}
      </p>
    );
  }

  return (
    <div className="recipe-list">
      {recipes.map((meal) => (
        <RecipeCard
          key={meal.idMeal}
          meal={meal}
          toggleFavorite={toggleFavorite}
          isFavorite={favorites.some((fav) => fav.idMeal === meal.idMeal)}
        />
      ))}
    </div>
  );
}

export default RecipeList;
