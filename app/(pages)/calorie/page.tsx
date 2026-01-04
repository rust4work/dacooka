"use client";

import React, { useState } from "react";
import {
  ChefHat,
  Target,
  ArrowLeft,
  TrendingUp,
  Clock,
  Users,
  Flame,
  Search,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { RecipeService } from "../../services/recipeServices";
import { RecipeShort, RecipeDetails } from "../../types/recipe";

export default function CalorieSearchPage() {
  const [calorieGoal, setCalorieGoal] = useState("");
  const [recipes, setRecipes] = useState<RecipeShort[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedRecipe, setSelectedRecipe] = useState<RecipeDetails | null>(
    null
  );
  const [detailsLoading, setDetailsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!calorieGoal) return;

    setLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const target = parseInt(calorieGoal);
      if (isNaN(target)) throw new Error("Invalid number");

      const min = Math.floor(target * 0.9);
      const max = Math.ceil(target * 1.1);

      const data = await RecipeService.findByCalories(min, max);
      setRecipes(data?.results || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch recipes");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRecipe = async (id: number) => {
    setDetailsLoading(true);
    try {
      const details = await RecipeService.getRecipeDetails(id);
      setSelectedRecipe(details);
    } catch (err) {
      console.error(err);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleBack = () => setSelectedRecipe(null);

  /* =======================
     DETAILS SKELETON
  ======================= */
  if (detailsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 px-6 py-12">
        <div className="max-w-5xl mx-auto animate-pulse">
          <div className="h-96 bg-gray-200 rounded-3xl mb-8" />
          <div className="h-10 bg-gray-200 rounded w-3/4 mb-4" />
          <div className="h-4 bg-gray-200 rounded mb-2" />
          <div className="h-4 bg-gray-200 rounded mb-2 w-5/6" />
          <div className="h-4 bg-gray-200 rounded mb-8 w-4/6" />

          <div className="grid grid-cols-2 gap-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 bg-gray-200 rounded" />
            ))}
          </div>

          <div className="h-14 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  /* =======================
     DETAILS VIEW
  ======================= */
  if (selectedRecipe) {
    const calories = selectedRecipe.nutrition?.nutrients.find(
      (n) => n.name === "Calories"
    )?.amount;

    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <nav className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                DaCooka
              </span>
            </div>

            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-cyan-600"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </nav>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="relative h-96">
              <Image
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-8">
              <h1 className="text-4xl font-bold mb-6">
                {selectedRecipe.title}
              </h1>

              <p
                className="text-gray-600 text-lg mb-6"
                dangerouslySetInnerHTML={{
                  __html: selectedRecipe.summary,
                }}
              />

              {calories && (
                <div className="mb-8 p-4 bg-cyan-50 rounded-xl font-semibold text-cyan-700">
                  Calories: {calories}
                </div>
              )}

              <h3 className="text-2xl font-bold mb-4">Ingredients</h3>
              <ul className="grid md:grid-cols-2 gap-3 mb-8">
                {selectedRecipe.extendedIngredients.map((ing, index) => (
                  <li key={String(index)} className="p-3 bg-gray-50 rounded-xl">
                    {ing.original}
                  </li>
                ))}
              </ul>

              <a
                href={selectedRecipe.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl font-semibold text-lg"
              >
                Get Cooking Instructions
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =======================
     SEARCH VIEW
  ======================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <nav className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              DaCooka
            </span>
          </div>

          <Link href="/" className="flex items-center gap-2 text-cyan-600">
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Link>
        </nav>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full mb-6">
            <Target className="w-4 h-4" />
            Calorie Search
          </div>

          <h1 className="text-5xl font-bold mb-4">
            Fit Your{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Calories
            </span>
          </h1>

          <form onSubmit={handleSearch} className="max-w-xl mx-auto relative">
            <Flame className="absolute left-6 top-1/2 -translate-y-1/2 text-orange-500" />
            <input
              type="number"
              value={calorieGoal}
              onChange={(e) => setCalorieGoal(e.target.value)}
              placeholder="Enter calories (e.g. 500)"
              className="w-full pl-16 pr-36 py-5 rounded-2xl border-2 border-gray-200"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl"
            >
              {loading ? "Searching..." : "Find"}
            </button>
          </form>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-64 bg-gray-200 rounded-3xl animate-pulse"
              />
            ))}
          </div>
        ) : recipes.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {recipes.map((r) => (
              <button
                key={r.id}
                onClick={() => handleSelectRecipe(r.id)}
                className="bg-white rounded-3xl shadow-lg hover:-translate-y-1 transition-all text-left"
              >
                <div className="h-48 relative">
                  <Image
                    src={r.image}
                    alt={r.title}
                    fill
                    className="object-cover rounded-t-3xl"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{r.title}</h3>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span className="flex gap-1">
                      <Clock className="w-4 h-4" />
                      {r.readyInMinutes} min
                    </span>
                    <span className="flex gap-1">
                      <Users className="w-4 h-4" />
                      {r.servings}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          calorieGoal && (
            <div className="text-center py-20 text-gray-500">
              <Search className="mx-auto mb-4 w-10 h-10" />
              No recipes found
            </div>
          )
        )}
      </div>
    </div>
  );
}
