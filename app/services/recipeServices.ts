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

  // Feature 2: Search by Ingredients
  searchByIngredients: async (ingredients: string) => {
    const response = await apiClient.get("/recipes/findByIngredients", {
      params: { ingredients, number: 5 },
    });
    return response.data;
  },

  // Feature 3: Get Substitutes (The "Extra" feature)
  getIngredientSubstitutes: async (ingredientName: string) => {
    const response = await apiClient.get("/food/ingredients/substitutes", {
      params: { ingredientName },
    });
    return response.data;
  },
};
