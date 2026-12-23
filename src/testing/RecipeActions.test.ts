import { test, expect, vi, beforeEach, afterEach } from "vitest";
import axios from "axios";
import { useRecipeStore } from "../store/useRecipeStore";
import { useAuthStore } from "../store/useAuthStore";
import type { Recipe } from "../types/Recipe";

beforeEach(() => {
  useAuthStore.getState().signOut();

  useRecipeStore.setState({
    recipesList: [],
    fetchingDishes: false,
    hasLoaded: false,
    loadError: ""
  });

});

afterEach(() => {
  vi.restoreAllMocks();
  useAuthStore.getState().signOut();
});

test("handls failed recipe data loading", async () => {
  vi.spyOn(axios, "get").mockRejectedValue(new Error("Network error"));

  await useRecipeStore.getState().loadRecipes();

  const recipeState = useRecipeStore.getState();

  expect(recipeState.loadError).toBe("Couldn't load recipes. Please try again.");
  expect(recipeState.recipesList).toEqual([]);
  expect(recipeState.fetchingDishes).toBe(false);
  expect(recipeState.hasLoaded).toBe(false)

});

test("deletes a recipe created by the logged in user", () => {
  useAuthStore.getState().signIn("demo", "demo123");

  const homemadeRecipe: Recipe = {
    id: 31,
    name: "Tomato Pasta",
    category: "Lunch",
    cookingTime: 25,
    description: "Simple homemade pasta.",
    ingredients: ["Pasta", "Tomato sauce"],
    instructions: ["Cook pasta.", "Add sauce."],
    isUserRecipe: true,
    ownerId: "demo",
    isPublished: false
  };

  useRecipeStore.setState({
    recipesList: [homemadeRecipe]
  });

  const deleted = useRecipeStore.getState().deleteRecipe(31);
  expect(deleted).toBe(true);
  expect(useRecipeStore.getState().recipesList).toEqual([]);
});