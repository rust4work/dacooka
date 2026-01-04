"use client";
import React, { useState, useEffect } from "react";
import {
  ChefHat,
  Search,
  ArrowLeft,
  Clock,
  Users,
  X,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import { RecipeService } from "../../services/recipeServices";
import { RecipeShort, RecipeDetails } from "../../types/recipe";
import Link from "next/link";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<RecipeShort[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeDetails | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    const delaySearch = setTimeout(async () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        return;
      }

      setLoading(true);
      try {
        const data = await RecipeService.searchRecipe(searchQuery);

        // Spoonacular возвращает { results: [...] }
        setSearchResults(data.results);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(delaySearch);
  }, [searchQuery]);

  const handleSelectRecipe = async (recipeId: number) => {
    setDetailsLoading(true);
    try {
      const details = await RecipeService.getRecipeDetails(recipeId);
      setSelectedRecipe(details);
    } catch (error) {
      console.error("Error fetching recipe details:", error);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleBack = () => {
    setSelectedRecipe(null);
  };

  const calories = selectedRecipe?.nutrition?.nutrients.find(
    (n) => n.name === "Calories"
  )?.amount;
  const protein = selectedRecipe?.nutrition?.nutrients.find(
    (n) => n.name === "Protein"
  )?.amount;
  const carbs = selectedRecipe?.nutrition?.nutrients.find(
    (n) => n.name === "Carbs"
  )?.amount;
  const fat = selectedRecipe?.nutrition?.nutrients.find(
    (n) => n.name === "Fat"
  )?.amount;

  if (selectedRecipe) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-5xl mx-auto px-6 py-12">
          {/* Header */}
          <nav className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                DaCooka
              </span>
            </div>
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Search
            </button>
          </nav>

          {/* Recipe Details */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            {/* Hero Image */}
            <div className="relative h-96 overflow-hidden">
              <Image
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                className="w-full h-full object-cover"
                width={500}
                height={500}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  {selectedRecipe.title}
                </h1>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span className="text-lg">
                      {selectedRecipe.readyInMinutes} min
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    <span className="text-lg">
                      {selectedRecipe.servings} servings
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12">
              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">
                  About This Recipe
                </h2>
                <p
                  className="text-gray-600 text-lg leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: selectedRecipe.summary,
                  }}
                />
              </div>

              {/* Nutrition */}
              <div className="mb-8 p-6 bg-blue-50 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  Nutrition Facts
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {calories}
                    </div>
                    <div className="text-sm text-gray-600">Calories</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {protein}
                    </div>
                    <div className="text-sm text-gray-600">Protein</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {carbs}
                    </div>
                    <div className="text-sm text-gray-600">Carbs</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {fat}
                    </div>
                    <div className="text-sm text-gray-600">Fat</div>
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  Ingredients
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {selectedRecipe.extendedIngredients.map(
                    (ingredient, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                      >
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">
                          {ingredient.original}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2">
                View Cooking Instructions
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <nav className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              DaCooka
            </span>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </nav>

        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Recipe Search
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Find Your Perfect{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Recipe
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Search through thousands of recipes to find exactly what you&#39;re
            craving
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for recipes... (e.g., chicken, pasta, vegan)"
                className="w-full pl-16 pr-16 py-5 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-lg shadow-lg"
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Search Results */}
        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-3xl shadow-lg overflow-hidden animate-pulse"
              >
                <div className="w-full h-48 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : searchResults.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {searchResults.map((recipe) => (
              <button
                key={recipe.id}
                onClick={() => handleSelectRecipe(recipe.id)}
                className="group bg-white rounded-3xl shadow-lg shadow-gray-200/50 hover:shadow-xl hover:shadow-blue-200/50 transition-all hover:-translate-y-1 overflow-hidden border border-gray-100 text-left"
              >
                <div className="relative overflow-hidden h-48">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
                    {recipe.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{recipe.readyInMinutes} min</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{recipe.servings} servings</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : searchQuery ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg">
              No recipes found. Try a different search term!
            </p>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-blue-400" />
            </div>
            <p className="text-gray-500 text-lg">
              Start typing to search for delicious recipes
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
