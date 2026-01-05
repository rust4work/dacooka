// src/types/recipe.ts

import { Key } from "react";

export interface Ingredient {
  id: number;
  name: string;
  amount: number;
  unit: string;
  original: string;
}

export interface Recipe {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  summary: string;
  extendedIngredients: Ingredient[];
  instructions: string;
  sourceUrl: string;
  analyzedInstructions: {
    steps: {
      number: number;
      step: string;
    }[];
  }[];
}

// Type for the "Random" response which returns an array under a 'recipes' key
export interface RandomRecipeResponse {
  recipes: Recipe[];
}

// Type for "Search by Ingredient" (which returns an array directly)
export type IngredientSearchResponse = Recipe[];

// types/recipe.ts
export interface RecipeShort {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
}

export interface RecipeDetails extends RecipeShort {
  sourceUrl: string | undefined;
  summary: string;
  extendedIngredients: {
    id: Key | null | undefined;
    original: string;
  }[];
  nutrition?: RecipeNutrition;
}

export interface RecipeNutrition {
  nutrients: { name: string; amount: number; unit: string }[];
}
