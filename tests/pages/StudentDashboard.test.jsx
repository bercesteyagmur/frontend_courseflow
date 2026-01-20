import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// 1) Mock auth hook so component has an accessToken
vi.mock("../../src/hooks/useAuth", () => {
  const useAuth = () => ({
    auth: { accessToken: "fake-token" },
    setAuth: vi.fn(),
  });
  return {
    useAuth,
    default: useAuth,
  };
});

// 2) Mock API service that fetches dashboard data
vi.mock("../../src/api/dashboardService", () => ({
  getStudentDashboardData: vi.fn(),
}));

import { getStudentDashboardData } from "../../src/api/dashboardService";
import StudentDashboard from "../../src/pages/StudentDashboard.jsx";

const sampleStudentData = {
  user: { firstName: "Alice" },
  stats: {
    lessonsCompleted: 5,
    coursesEnrolled: 2,
    points: 120,
    streak: 3,
  },
  weeklyGoalPercent: 50,
  weeklyGoalCompleted: 3,
  weeklyGoalTarget: 6,
  continueLearning: [],
  achievements: [],
  leaderboard: [],
};

describe("StudentDashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading state initially", async () => {
    // make the promise pending so it's still loading
    getStudentDashboardData.mockImplementation(
      () => new Promise(() => {}) // never resolves
    );

      render(
          <MemoryRouter>
              <StudentDashboard />
          </MemoryRouter>
      );

    expect(
      screen.getByText(/Loading your dashboard/i)
    ).toBeInTheDocument();
  });

  it("renders welcome message and stats when data loads", async () => {
    getStudentDashboardData.mockResolvedValueOnce(sampleStudentData);

      render(
          <MemoryRouter>
              <StudentDashboard />
          </MemoryRouter>
      );

    // waits for the async effect to finish
    expect(
      await screen.findByText(/Welcome Alice/)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Lessons completed/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Courses enrolled/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Points/i)).toBeInTheDocument();
  });

  it("shows error message when API call fails", async () => {
    // reject with an object that has no message to trigger the fallback text
    getStudentDashboardData.mockRejectedValueOnce({});

      render(
          <MemoryRouter>
              <StudentDashboard />
          </MemoryRouter>
      );

    expect(
        await screen.findByText(/Failed to load dashboard/i)
    ).toBeInTheDocument();
  });
});
