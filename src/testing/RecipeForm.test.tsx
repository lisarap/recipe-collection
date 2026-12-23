import { test, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import RecipeForm from "../components/RecipeForm";

afterEach(cleanup);

test("Empty form submission test", () => {
  const saveRecipe = vi.fn();

  render(
    <RecipeForm
      onSave={saveRecipe}
      buttonText="Add Recipe"
    />
  );

  fireEvent.click(
    screen.getByRole("button", { name: "Add Recipe" })
   );

  expect(
     screen.getByText("Recipe name must have at least 3 characters.")
  ).toBeTruthy();

  expect(
    screen.getByText("Enter a valid cooking time.")
  ).toBeTruthy();

  expect(
    screen.getByText("Description must have at least 10 characters.")
  ).toBeTruthy();

  expect(
    screen.getByText("Add at least one ingredient.")
  ).toBeTruthy();

  expect(
    screen.getByText("Add at least one cooking step.")
  ).toBeTruthy();


  expect(saveRecipe).not.toHaveBeenCalled();
});

test("Recipe submission with valid information", () => {
  const saveRecipe = vi.fn();

  render(
    <RecipeForm
      onSave={saveRecipe}
      buttonText="Add Recipe"
    />
  );

  fireEvent.change(screen.getByLabelText("Recipe Name"), {
    target: { value: "Cake" }
  });

  fireEvent.change(screen.getByLabelText("Category"), {
    target: { value: "Dessert" }
  });

  fireEvent.change(screen.getByLabelText("Cooking Time (minutes)"), {
    target: { value: "50" }
  });

  fireEvent.change(screen.getByLabelText("Description"), {
    target: { value: "Homemade easy cake." }
  });

  fireEvent.change(screen.getByLabelText("Ingredients"), {
    target: { value: "Flour\nButter\nSugar" }
  });

  fireEvent.change(screen.getByLabelText("Instructions"), {
    target: { value: "Mix everything.\nBake." }
  });

  fireEvent.click(
    screen.getByRole("button", { name: "Add Recipe" })
  );

  expect(saveRecipe).toHaveBeenCalledTimes(1);

  expect(saveRecipe).toHaveBeenCalledWith({
    name: "Cake",
    category: "Dessert",
    cookingTime: 50,
    description: "Homemade easy cake.",
    ingredients: ["Flour", "Butter", "Sugar"],
    instructions: ["Mix everything.", "Bake."],
    image: undefined
  });
});