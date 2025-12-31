import apiClient from "../lib/api-client";
import { RandomRecipeResponse } from "../types/recipe";

export const RecipeService = {
  // Feature 1: Get Random Recipes
  getRandomRecipes: async (number: number = 10) => {
    const response = await apiClient.get<RandomRecipeResponse>(
      "/recipes/random",
      {
        params: { number },
      }
    );
    return response.data.recipes;
  },

  // Feature 2: Seatch Recipe

  searchRecipe: async (query: string) => {
    const { data } = await apiClient.get("/recipes/complexSearch", {
      params: { query, number: 5 },
    });
    return data; // Spoonacular-style response
  },

  getRecipeDetails: async (id: number) => {
    const { data } = await apiClient.get(`/recipes/${id}/information`);
    return data;
  },

  // Feature 3: Get Substitutes (The "Extra" feature)
  getIngredientSubstitutes: async (ingredientName: string) => {
    const response = await apiClient.get("/food/ingredients/substitutes", {
      params: { ingredientName },
    });
    return response.data;
  },
};
