import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoute";
import { useAuthStore } from "../store/useAuthStore";

afterEach(cleanup);

test("logout users get redirected to login", async () => {
  useAuthStore.getState().signOut();

  render(
    <MemoryRouter initialEntries={["/myRecipes"]}>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route
            path="/myRecipes"
            element={<h1>My Recipes</h1>}
          />
        </Route>

        <Route
          path="/login"
          element={<h1>Login</h1>}
        />
      </Routes>
    </MemoryRouter>
  );

  const loginHeading = await screen.findByRole("heading", {
   name: "Login" });

   expect(loginHeading.textContent).toBe("Login");

  expect(
     screen.queryByRole("heading", { name: "My Recipes" })
  ).toBeNull();
});