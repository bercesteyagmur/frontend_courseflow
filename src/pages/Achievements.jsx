import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { getUserIdFromToken } from "../api/Jwt";
import getUserAchievements from "../api/achievementService";
import AchievementBadge from "../components/dashboard/AchievementBadge";

export default function Achievements() {
  const { auth } = useAuth();
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAchievements = async () => {
      if (!auth?.accessToken) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const userId = getUserIdFromToken(auth.accessToken);
        if (!userId) {
          setError("Unable to identify user");
          return;
        }

        const data = await getUserAchievements(userId);
        setAchievements(data || []);
      } catch (err) {
        console.error("Error fetching achievements:", err);
        setError("Failed to load achievements");
      } finally {
        setLoading(false);
      }
    };

    fetchAchievements();
  }, [auth?.accessToken]);

  if (loading) {
    return (
      <main className="container">
        <h1>Achievements</h1>
        <p>Loading...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container">
        <h1>Achievements</h1>
        <p style={{ color: "crimson" }}>{error}</p>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Achievements</h1>
      {achievements.length > 0 ? (
        <div className="grid grid-3" style={{ marginTop: "1.5rem" }}>
          {achievements.map((achievement) => (
            <AchievementBadge
              key={achievement.id}
              name={achievement.name || achievement.achievement?.name}
              iconUrl={achievement.iconUrl || achievement.achievement?.iconUrl}
              note={achievement.note || achievement.achievement?.description}
            />
          ))}
        </div>
      ) : (
        <p style={{ color: "#6b7280", marginTop: "1.5rem" }}>
          No achievements yet. Keep learning to earn your first badge.
        </p>
      )}
    </main>
  );
}
