import React, { useState, useEffect } from "react";
import "./App.css";
import RecipeModal from "./components/RecipeModal";

function App() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [popularMeals, setPopularMeals] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const API_KEY = "a7aacdf4527f4d7bb7926a1dc680a377";
  const MAIN_API = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&number=10`;
  const BACKUP_API = `https://www.themealdb.com/api/json/v1/1/search.php?s=`;

  useEffect(() => {
    fetch(MAIN_API)
      .then(res => res.json())
      .then(data => {
        if (data.results?.length) {
          setPopularMeals(data.results);
        } else {
          fetch(`${BACKUP_API}chicken`)
            .then(res => res.json())
            .then(data => setPopularMeals(data.meals || []));
        }
      })
      .catch(() => {
        fetch(`${BACKUP_API}chicken`)
          .then(res => res.json())
          .then(data => setPopularMeals(data.meals || []));
      });
  }, []);

  const searchRecipes = e => {
    e.preventDefault();
    fetch(`https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${search}&number=10`)
      .then(res => res.json())
      .then(data => {
        if (data.results?.length) {
          setRecipes(data.results);
        } else {
          fetch(`${BACKUP_API}${search}`)
            .then(res => res.json())
            .then(data => setRecipes(data.meals || []));
        }
      })
      .catch(() => {
        fetch(`${BACKUP_API}${search}`)
          .then(res => res.json())
          .then(data => setRecipes(data.meals || []));
      });
  };

  // Fetch details when a recipe is clicked
  const openRecipe = async (recipe) => {
    let details = null;

    if (recipe.id) {
      // Spoonacular API
      const res = await fetch(`https://api.spoonacular.com/recipes/${recipe.id}/information?apiKey=${API_KEY}`);
      details = await res.json();
    } else if (recipe.idMeal) {
      // TheMealDB API
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipe.idMeal}`);
      const data = await res.json();
      details = data.meals ? data.meals[0] : null;
    }

    setSelectedRecipe(details);
    setShowModal(true);
  };

  const renderCard = (meal) => (
    <div key={meal.id || meal.idMeal} className="recipe-card" onClick={() => openRecipe(meal)}>
      <img src={meal.image || meal.strMealThumb} alt={meal.title || meal.strMeal} />
      <h4>{meal.title || meal.strMeal}</h4>
    </div>
  );

  return (
    <div className="app">
      <h1 className="title">🍽 My Recipe App</h1>

      <form className="search-form" onSubmit={searchRecipes}>
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <h2>Popular Recipes</h2>
      <div className="card-container">
        {popularMeals.map(renderCard)}
      </div>

      {recipes.length > 0 && (
        <>
          <h2>Search Results</h2>
          <div className="card-container">
            {recipes.map(renderCard)}
          </div>
        </>
      )}

      {showModal && selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setShowModal(false)} />
      )}

      <footer>
        &copy; {new Date().getFullYear()} Emperor. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
