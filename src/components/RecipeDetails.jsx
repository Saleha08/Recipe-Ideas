import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./RecipeDetails.css";

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();
        if (data.meals && data.meals.length > 0) {
          setMeal(data.meals[0]);
        } else {
          setError("Recipe not found.");
        }
      } catch (err) {
        setError("Network error. Please try again later.");
      }
    };
    fetchMeal();
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!meal) return <p className="loading">Loading...</p>;

  return (
    <div className="recipe-details">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <img src={meal.strMealThumb} alt={meal.strMeal} className="details-img" />
      <h2>{meal.strMeal}</h2>

      <p>
        <strong>Category:</strong> {meal.strCategory}
      </p>
      <p>
        <strong>Area:</strong> {meal.strArea}
      </p>

      <h3>Ingredients:</h3>
      <ul className="ingredients-list">
        {Array.from({ length: 20 }, (_, i) => i + 1)
          .map((num) => {
            const ingredient = meal[`strIngredient${num}`];
            const measure = meal[`strMeasure${num}`];
            if (ingredient && ingredient.trim()) {
              return (
                <li key={num}>
                  {ingredient} – {measure}
                </li>
              );
            }
            return null;
          })
          .filter(Boolean)}
      </ul>

      <h3>Instructions:</h3>
      <p className="instructions">{meal.strInstructions}</p>

      {meal.strYoutube && (
        <a
          href={meal.strYoutube}
          target="_blank"
          rel="noopener noreferrer"
          className="yt-link"
        >
          ▶ Watch on YouTube
        </a>
      )}
    </div>
  );
}

export default RecipeDetails;
