import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RecipeList from "./components/RecipeList";
import RecipeDetails from "./components/RecipeDetails";
import "./App.css";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [avoid, setAvoid] = useState("");
  const [mood, setMood] = useState("");
  const [time, setTime] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const fetchRecipes = async () => {
    if (!ingredient.trim()) {
      setError("Please enter at least one ingredient!");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const firstIngredient = ingredient.split(",")[0].trim();
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${firstIngredient}`
      );
      const data = await res.json();

      if (!data.meals) {
        setRecipes([]);
        setError("No recipes found!");
      } else {
        let filtered = data.meals;

        if (avoid.trim()) {
          filtered = filtered.filter(
            (meal) =>
              !meal.strMeal.toLowerCase().includes(avoid.toLowerCase())
          );
        }

        // Mood simulation
        if (mood === "Comfort") filtered = filtered.slice(0, 6);
        else if (mood === "Adventurous") filtered = filtered.reverse();

        // Time simulation
        if (time === "Quick") filtered = filtered.slice(0, 4);

        setRecipes(filtered);
      }
    } catch {
      setError("Oops! Could not fetch recipes.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (meal) => {
    const exists = favorites.find((fav) => fav.idMeal === meal.idMeal);
    if (exists) {
      setFavorites(favorites.filter((fav) => fav.idMeal !== meal.idMeal));
    } else {
      setFavorites([...favorites, meal]);
    }
  };

  return (
    <Router>
      <div className="app">
        <h1>🍑 Recipe Ideas</h1>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="filters">
                  <input
                    type="text"
                    placeholder="Enter ingredients (e.g., chicken, tomato)"
                    value={ingredient}
                    onChange={(e) => setIngredient(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Ingredients to avoid (optional)"
                    value={avoid}
                    onChange={(e) => setAvoid(e.target.value)}
                  />

                  <select value={mood} onChange={(e) => setMood(e.target.value)}>
                    <option value="">Select mood</option>
                    <option value="Comfort">Comfort Food</option>
                    <option value="Adventurous">Adventurous</option>
                    <option value="Healthy">Healthy</option>
                  </select>

                  <select value={time} onChange={(e) => setTime(e.target.value)}>
                    <option value="">Select time</option>
                    <option value="Quick">Quick (≤15 mins)</option>
                    <option value="Normal">Normal (15–30 mins)</option>
                    <option value="Long">Long (≥30 mins)</option>
                  </select>

                  <button onClick={fetchRecipes}>Find Recipes</button>
                </div>

                {loading && <p className="loading">Loading recipes...</p>}
                {error && <p className="error">{error}</p>}

                <h2>❤️ Favorites</h2>
                <RecipeList
                  recipes={favorites}
                  toggleFavorite={toggleFavorite}
                  favorites={favorites}
                  isFavoriteList={true}
                />

                <h2>🍽️ Results</h2>
                <RecipeList
                  recipes={recipes}
                  toggleFavorite={toggleFavorite}
                  favorites={favorites}
                />
              </>
            }
          />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
