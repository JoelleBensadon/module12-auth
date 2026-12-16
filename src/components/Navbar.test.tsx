import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { test, expect } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import Navbar from "./Navbar";

function renderNavbar(role?: string) {
  if (role) {
    localStorage.setItem("token", "test-token");
    localStorage.setItem("role", role);
    localStorage.setItem("name", "Test User");
  }

  render(
    <MemoryRouter>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/login" element={<h1>Login Page</h1>} />
          <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

test("shows login link for guests", () => {
  renderNavbar();

  expect(
    screen.getByRole("link", { name: /login/i })
  ).toBeInTheDocument();
});

test("navigates to the dashboard", async () => {
  renderNavbar("student");

  await userEvent.click(
    screen.getByRole("link", { name: /dashboard/i })
  );

  expect(
    screen.getByText("Dashboard Page")
  ).toBeInTheDocument();
});

test("shows admin panel link for admins", () => {
  renderNavbar("admin");

  expect(
    screen.getByRole("link", { name: /admin panel/i })
  ).toBeInTheDocument();
});

test("logs out the authenticated user", async () => {
  renderNavbar("student");

  await userEvent.click(
    screen.getByRole("button", { name: /logout/i })
  );

  expect(localStorage.getItem("token")).toBeNull();

  expect(
    screen.getByText("Login Page")
  ).toBeInTheDocument();
});