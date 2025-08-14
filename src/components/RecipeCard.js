import React from "react";
import "./RecipeCard.css";

const RecipeCard = ({ recipe, onClick }) => {
  const image =
    recipe.image || recipe.strMealThumb || "https://via.placeholder.com/300";
  const title = recipe.title || recipe.strMeal || "No Title Available";

  return (
    <div className="recipe-card" onClick={onClick}>
      <img src={image} alt={title} className="recipe-img" />
      <h3>{title}</h3>
    </div>
  );
};

export default RecipeCard;
