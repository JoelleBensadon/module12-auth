import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { test, expect } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import ProtectedRoute from "./ProtectedRoute";

function renderProtectedRoute(authenticated: boolean) {
  if (authenticated) {
    localStorage.setItem("token", "test-token");
    localStorage.setItem("role", "student");
    localStorage.setItem("name", "Student User");
  }

  render(
    <MemoryRouter initialEntries={["/dashboard"]}>
      <AuthProvider>
        <Routes>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <h1>Dashboard</h1>
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<h1>Login Page</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

test("allows authenticated users to access the dashboard", () => {
  renderProtectedRoute(true);

  expect(screen.getByText("Dashboard")).toBeInTheDocument();
});

test("redirects unauthenticated users to login", () => {
  renderProtectedRoute(false);

  expect(screen.getByText("Login Page")).toBeInTheDocument();
  expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
});