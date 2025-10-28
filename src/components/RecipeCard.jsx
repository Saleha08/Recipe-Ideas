import React from "react";
import { useNavigate } from "react-router-dom";
import "./RecipeCard.css";

function RecipeCard({ meal, toggleFavorite, isFavorite }) {
  const navigate = useNavigate();

  return (
    <div className="recipe-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>

      <div className="card-actions">
        <button
          className="details-btn"
          onClick={() => navigate(`/recipe/${meal.idMeal}`)}
        >
          View Details
        </button>
        <button
          className={`fav-btn ${isFavorite ? "active" : ""}`}
          onClick={() => toggleFavorite(meal)}
        >
          {isFavorite ? "★ Saved" : "☆ Save"}
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
