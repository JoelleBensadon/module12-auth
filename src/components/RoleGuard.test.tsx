import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import RoleGuard from "./RoleGuard";

function renderRoleGuard(role: string) {
  localStorage.setItem("token", "test-token");
  localStorage.setItem("role", role);
  localStorage.setItem("name", "Test User");

  render(
    <AuthProvider>
      <RoleGuard roleRequired="admin">
        <p>Admin Content</p>
      </RoleGuard>
    </AuthProvider>
  );
}

test("shows admin content to administrators", () => {
  renderRoleGuard("admin");

  expect(screen.getByText("Admin Content")).toBeInTheDocument();
});

test("hides admin content from students", () => {
  renderRoleGuard("student");

  expect(screen.queryByText("Admin Content")).not.toBeInTheDocument();
});