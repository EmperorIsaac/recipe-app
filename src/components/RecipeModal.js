import React from "react";
import "./RecipeModal.css";

function RecipeModal({ recipe, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>✖</button>
        
        <h2>{recipe.title || recipe.strMeal}</h2>
        <img src={recipe.image || recipe.strMealThumb} alt={recipe.title || recipe.strMeal} />

        {recipe.extendedIngredients && (
          <>
            <h3>Ingredients:</h3>
            <ul>
              {recipe.extendedIngredients.map((ing, idx) => (
                <li key={idx}>{ing.original}</li>
              ))}
            </ul>
          </>
        )}

        {recipe.strIngredient1 && (
          <>
            <h3>Ingredients:</h3>
            <ul>
              {Object.keys(recipe)
                .filter(k => k.startsWith("strIngredient") && recipe[k])
                .map((key, idx) => (
                  <li key={idx}>{recipe[key]}</li>
                ))}
            </ul>
          </>
        )}

        <h3>Instructions:</h3>
        <p>{recipe.instructions || recipe.strInstructions}</p>
      </div>
    </div>
  );
}

export default RecipeModal;
