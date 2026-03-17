import React from 'react';

function RecipeCard({ recipe }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      <img 
        src={recipe.image}
        alt={recipe.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-6 flex flex-col flex-grow">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2 truncate">{recipe.name}</h2>
        <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{recipe.description}</p>
        <div className="mt-auto">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
            View Recipe
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
