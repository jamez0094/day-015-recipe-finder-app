import React from 'react';
import RecipeCard from './components/RecipeCard';
import recipesData from './data/recipes';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-blue-800 tracking-tight leading-none">
          Delicious Recipes
        </h1>
        <p className="text-xl text-gray-600 mt-2">
          Discover amazing dishes from around the world
        </p>
      </header>

      <main className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipesData.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </main>

      <footer className="text-center mt-12 py-4 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Recipe Finder App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
