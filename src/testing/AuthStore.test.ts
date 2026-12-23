import { test, expect, afterEach } from "vitest";
import { useAuthStore } from "../store/useAuthStore";

afterEach(() => {
  useAuthStore.getState().signOut();
});

test("when user logout authentication details are cleared", () => {
  const signedIn = useAuthStore
    .getState()
    .signIn("demo", "demo123");

  expect(signedIn).toBe(true);
  expect(useAuthStore.getState().currentUser).toBe("demo");
  expect(sessionStorage.getItem("goodfoodToken")).toBe("demo:demo");

  useAuthStore.getState().signOut();

  expect(useAuthStore.getState().currentUser).toBeNull();
  expect(sessionStorage.getItem("goodfoodToken")).toBeNull();
});