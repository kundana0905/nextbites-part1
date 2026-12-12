"use client";

import { useState } from "react";
import type { Recipe } from "../data/recipes";
import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visibleRecipes = recipes.filter((recipe) =>
    `${recipe.title} ${recipe.cuisine}`.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <label className="search-label" htmlFor="recipe-search">
        Search recipes
      </label>
      <input
        id="recipe-search"
        className="search-input"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search recipes or cuisines..."
      />
      {visibleRecipes.length === 0 ? (
        <p className="empty" role="status">
          No recipes match &quot;{query.trim()}&quot;. Try another search.
        </p>
      ) : (
        <div className="grid">
          {visibleRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </>
  );
}
