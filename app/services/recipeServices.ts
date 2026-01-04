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
      params: { query, number: 5, addRecipeInformation: true },
    });
    return data; // Spoonacular-style response
  },

  findByCalories: async (min: number, max: number, number: number = 9) => {
    const { data } = await apiClient.get("/recipes/complexSearch", {
      params: {
        minCalories: min,
        maxCalories: max,
        number,
        addRecipeInformation: true,
      },
    });
    return data;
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
