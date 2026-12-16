import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { test, expect, vi } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import Login from "./Login";

function renderLogin() {
  render(
    <MemoryRouter initialEntries={["/login"]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={<h1>Dashboard</h1>}
          />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

test("updates login form inputs", async () => {
  renderLogin();

  const username = screen.getByPlaceholderText("Username");
  const password = screen.getByPlaceholderText("Password");

  await userEvent.type(username, "student");
  await userEvent.type(password, "password");

  expect(username).toHaveValue("student");
  expect(password).toHaveValue("password");
});

test("logs in successfully using a mocked API", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      token: "test-token",
      role: "student",
      name: "Student User",
    }),
  }));

  renderLogin();

  await userEvent.type(
    screen.getByPlaceholderText("Username"), "student"
  );

  await userEvent.type(
    screen.getByPlaceholderText("Password"), "password"
  );

  await userEvent.click(
    screen.getByRole("button", { name: /login/i })
  );

  expect(
    await screen.findByText("Dashboard")
  ).toBeInTheDocument();

  expect(localStorage.getItem("token")).toBe("test-token");
});

test("displays an error for invalid credentials", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: false,
    status: 401,
    json: async () => ({
      message: "Invalid credentials",
    }),
  }));

  renderLogin();

  await userEvent.type(
    screen.getByPlaceholderText("Username"), "wrong"
  );

  await userEvent.type(
    screen.getByPlaceholderText("Password"), "wrong"
  );

  await userEvent.click(
    screen.getByRole("button", { name: /login/i })
  );

  expect(
    await screen.findByText(/invalid credentials|login failed/i)
  ).toBeInTheDocument();
});