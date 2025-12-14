import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// Mock auth hook
vi.mock("../../src/hooks/useAuth", () => ({
  useAuth: () => ({
    auth: { accessToken: "fake-token" },
  }),
}));

// Mock API service
vi.mock("../../src/api/dashboardService", () => ({
  getTeacherDashboardData: vi.fn(),
}));

import { getTeacherDashboardData } from "../../src/api/dashboardService";
import TeacherDashboard from "../../src/pages/TeacherDashboard.jsx";

const sampleTeacherData = {
  user: { firstName: "Bob" },
  stats: {
    courses: 4,
    lessons: 20,
  },
  recentLessons: [],
};

describe("TeacherDashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // avoid real alert popups in tests
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  it("renders loading state initially", async () => {
    getTeacherDashboardData.mockImplementation(
      () => new Promise(() => {}) // never resolves
    );

      render(
          <MemoryRouter>
              <TeacherDashboard />
          </MemoryRouter>
      );

    expect(
      screen.getByText(/Loading your dashboard/i)
    ).toBeInTheDocument();
  });

  it("renders welcome message and basic stats when data loads", async () => {
    getTeacherDashboardData.mockResolvedValueOnce(sampleTeacherData);

      render(
          <MemoryRouter>
              <TeacherDashboard />
          </MemoryRouter>
      );

    expect(
      await screen.findByText(/Welcome Bob/)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Courses created/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Estimated lessons/i)
    ).toBeInTheDocument();

    // buttons should be there
    expect(
        screen.getByRole("button", { name: /Create course/i })
    ).toBeInTheDocument();

    expect(
        screen.getByRole("button", { name: /Create lesson/i })
    ).toBeInTheDocument();
  });

  it("shows error message when API call fails", async () => {
    // reject with no message to use fallback text
    getTeacherDashboardData.mockRejectedValueOnce({});

      render(
          <MemoryRouter>
              <TeacherDashboard />
          </MemoryRouter>
      );

    expect(
        await screen.findByText(/Failed to load teacher dashboard/i)
    ).toBeInTheDocument();
  });
});
