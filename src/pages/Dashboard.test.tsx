import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { test, expect } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import Dashboard from "./Dashboard";

function renderDashboard(role: string) {
  localStorage.setItem("token", "test-token");
  localStorage.setItem("role", role);
  localStorage.setItem("name", "Test User");

  render(
    <MemoryRouter>
      <AuthProvider>
        <Dashboard />
      </AuthProvider>
    </MemoryRouter>
  );
}

test("renders the student dashboard", () => {
  renderDashboard("student");

  expect(screen.getByText(/view courses/i)).toBeInTheDocument();
  expect(screen.getByText(/view grades/i)).toBeInTheDocument();
});

test("renders the admin dashboard", () => {
  renderDashboard("admin");

  expect(screen.getByText(/manage users/i)).toBeInTheDocument();
  expect(screen.getByText(/reports/i)).toBeInTheDocument();
});

test("hides admin features from students", () => {
  renderDashboard("student");

  expect(screen.queryByText(/manage users/i)).not.toBeInTheDocument();
});