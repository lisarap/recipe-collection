import { test, expect, beforeEach, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup,
  act
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Recipes from "../pages/Recipes";
import { useRecipeStore } from "../store/useRecipeStore";
import { useAuthStore } from "../store/useAuthStore";
import type { Recipe } from "../types/Recipe";

const sampleDishes: Recipe[] = [
  {
    id: 1,
    name: "Tomato Pasta",
    category: "Lunch",
    cookingTime: 25,
    description: "Pasta with homemade tomato sauce.",
    ingredients: ["Pasta", "Tomatoes"],
    instructions: ["Cook pasta.", "Add tomato sauce."]
  },
  {
    id: 2,
    name: "Creamy Pasta",
    category: "Dinner",
    cookingTime: 30,
    description: "Pasta with a creamy sauce.",
    ingredients: ["Pasta", "Cream"],
    instructions: ["Cook pasta.", "Add cream."]
  },
  {
    id: 3,
    name: "Chicken Fried Rice",
    category: "Lunch",
    cookingTime: 30,
    description: "Fried rice with chicken and vegetables.",
    ingredients: ["Rice", "Chicken"],
    instructions: ["Cook rice.", "Fry chicken with rice."]
  },
  {
    id: 31,
    name: "Homemade Pizza",
    category: "Dinner",
    cookingTime: 45,
    description: "A delicious homemade pizza.",
    ingredients: ["Pizza dough", "Cheese"],
    instructions: ["Prepare dough.", "Add cheese and bake."],
    isUserRecipe: true,
    ownerId: "demo",
    isPublished: false
  }
];

beforeEach(() => {
  useAuthStore.getState().signOut();

  useRecipeStore.setState({
    recipesList: sampleDishes,
    fetchingDishes: false,
    hasLoaded: true,
    loadError: ""
  });
});

afterEach(() => {
  cleanup();
  useAuthStore.getState().signOut();
});

test("displays a private recipe after it is published", () => {
    useAuthStore.getState().signIn("demo", "demo123");

  render(
    <MemoryRouter>
      <Recipes />
    </MemoryRouter>
  );

  expect(
    screen.queryByRole("heading", { name: "Homemade Pizza" })
  ).toBeNull();

  act(() => {
    useRecipeStore.getState().publishRecipe(31);
  });

  expect(
    screen.getByRole("heading", { name: "Homemade Pizza" })
  ).toBeTruthy();

  const publishedDish = useRecipeStore
    .getState()
    .recipesList.find((dish) => dish.id === 31);

  expect(publishedDish?.isPublished).toBe(true);
});

test("filters recipes by search and category", () => {
  render(
    <MemoryRouter>
      <Recipes />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText("Search recipes"), {
     target: { value: "pasta" }
  });

  expect(
    screen.getByRole("heading", { name: "Tomato Pasta" })
  ).toBeTruthy();

  expect(
    screen.getByRole("heading", { name: "Creamy Pasta" })
  ).toBeTruthy();

  expect(
    screen.queryByRole("heading", { name: "Chicken Fried Rice" })
  ).toBeNull();

  fireEvent.change(screen.getByLabelText("Category"), {
    target: { value: "Lunch" }
  });

  expect(
    screen.getByRole("heading", { name: "Tomato Pasta" })
   ).toBeTruthy();

  expect(
    screen.queryByRole("heading", { name: "Creamy Pasta" })

  ).toBeNull();
});