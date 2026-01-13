import API from "./API";
import { decodeToken } from "./Jwt";

const WEEKLY_TARGET = 10;

async function safeGet(url, fallback) {
  try {
    const res = await API.get(url);
    return res?.data ?? fallback;
  } catch (err) {
    console.warn(`GET ${url} failed:`, err?.message || err);
    return fallback;
  }
}

export async function getStudentDashboardData(accessToken) {
  const decoded = decodeToken(accessToken) || {};
  const userId = decoded.userId;
  const emailFromToken = decoded.sub || decoded.subject || "";

  const profile = await safeGet("/user/profile", null);
  const firstName = profile?.firstName || "Student";
  const email = profile?.email || emailFromToken;

  let userAchievements = [];
  if (userId) {
    userAchievements = await safeGet(`/achievements/user/${userId}`, []);
  }

  let lessonsCompleted = 0;
  let totalPoints = 0;

  if (Array.isArray(userAchievements)) {
    userAchievements.forEach((ua) => {
      const a = ua.achievement || {};
      const points = typeof a.points === "number" ? a.points : 0;
      totalPoints += points;

      const code = (a.achievementCode || a.code || "").toString().toLowerCase();
      if (code.includes("lesson")) {
        lessonsCompleted += 1;
      }
    });
  }

  const coursesEnrolled = 0;
  const streak = lessonsCompleted > 0 ? 1 : 0;
  const weeklyGoalCompleted = coursesEnrolled > 0 ? lessonsCompleted : 0;
  const weeklyGoalPercent =
    WEEKLY_TARGET > 0
      ? Math.min(100, (weeklyGoalCompleted / WEEKLY_TARGET) * 100)
      : 0;

  const achievements = (userAchievements || []).map((ua) => {
    const a = ua.achievement || {};
    const parts = [];
    if (typeof a.points === "number") {
      parts.push(`+${a.points} pts`);
    }
    if (a.description) {
      parts.push(a.description);
    }
    return {
      id: ua.id ?? a.id,
      name: a.name || "Achievement",
      iconUrl: null,
      note: parts.join(" • ") || "Achievement",
    };
  });

  const leaderboard = await safeGet("/leaderboard", []);

  return {
    user: { firstName, email },
    stats: {
      lessonsCompleted,
      coursesEnrolled,
      points: totalPoints,
      streak,
    },
    weeklyGoalCompleted,
    weeklyGoalTarget: WEEKLY_TARGET,
    weeklyGoalPercent,
    continueLearning: [],
    achievements,
    leaderboard,
  };
}

export async function getTeacherDashboardData(accessToken) {
  const decoded = decodeToken(accessToken) || {};
  const emailFromToken = decoded.sub || decoded.subject || "";
  const createdCoursesIds = decoded.createdCourses || [];

  const profile = await safeGet("/user/profile", null);
  const firstName = profile?.firstName || "Teacher";
  const email = profile?.email || emailFromToken;

  const coursesCount = Array.isArray(createdCoursesIds)
    ? createdCoursesIds.length
    : 0;

  return {
    user: { firstName, email },
    stats: {
      courses: coursesCount,
      lessons: coursesCount * 4,
    },
    recentLessons: [],
  };
}
