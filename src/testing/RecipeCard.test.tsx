import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import type { Recipe } from "../types/Recipe";

afterEach(cleanup);

test("displays recipe information correctly", () => {
  const sampleRecipe: Recipe = {
    id: 2,
    name: "Fluffy Pancakes",
    category: "Breakfast",
    cookingTime: 20,
    description: "Soft homemade pancakes for a quick breakfast.",
    image: "images/pancakes.jpg",
    ingredients: ["Flour", "Milk", "Egg"],
    instructions: ["Mix the ingredients.", "Cook until golden."]

  };

  render(
    <MemoryRouter>
      <RecipeCard recipe={sampleRecipe} />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", { name: "Fluffy Pancakes" }).textContent
   ).toBe("Fluffy Pancakes");

  expect(
      screen.getByText("Breakfast").textContent
  ).toBe("Breakfast");

  expect(
    screen.getByText("Cooking time: 20 mins").textContent
  ).toBe("Cooking time: 20 mins");

  
  expect(
     screen.getByRole("link").getAttribute("href")
  ).toBe("/recipes/2");
});