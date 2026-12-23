import { test, expect, vi, beforeEach, afterEach } from "vitest";
import axios from "axios";
import { useRecipeStore } from "../store/useRecipeStore";
import type { Recipe } from "../types/Recipe";

beforeEach(() => {
  useRecipeStore.setState({
    recipesList: [],
    fetchingDishes: false,
    hasLoaded: false,
    loadError: ""
  })

});

afterEach(() => {
  vi.restoreAllMocks();
});

test("loads recipe data with no errors", async () => {
  const sampleRecipes: Recipe[] = [
    {
      id: 1,
      name: "Spaghetti Bolognese",
      category: "Dinner",
      cookingTime: 40,
      description: "A simple pasta dish.",
      ingredients: ["Spaghetti", "Tomato sauce"],
      instructions: ["Cook the spaghetti.", "Add the sauce."]
    }
  ];

  const axiosRequest = vi.spyOn(axios, "get").mockResolvedValue({
    data: sampleRecipes
  });

  const loadingRecipes = useRecipeStore.getState().loadRecipes();
  expect(useRecipeStore.getState().fetchingDishes).toBe(true);

   await loadingRecipes;
  const recipeState = useRecipeStore.getState();

  expect(axiosRequest).toHaveBeenCalledWith(
   `${import.meta.env.BASE_URL}data/recipes.json`
  );

  expect(recipeState.recipesList).toEqual(sampleRecipes);
  expect(recipeState.hasLoaded).toBe(true);
  expect(recipeState.fetchingDishes).toBe(false);
   expect(recipeState.loadError).toBe("");

});