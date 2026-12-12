import type { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="card">
      <div className="card-art" aria-hidden="true">
        {recipe.emoji}
      </div>
      <h2>{recipe.title}</h2>
      <div className="card-meta">
        <span>⏱ {recipe.minutes} min</span>
        <span>{recipe.difficulty}</span>
        <span>{recipe.cuisine}</span>
      </div>
    </article>
  );
}
