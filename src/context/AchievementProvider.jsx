import { useAchievementChecker } from "../hooks/useAchievementChecker.js";
import { AchievementContext } from "./AchievementContext.jsx";

export const AchievementProvider = ({ children }) => {
  const achievementChecker = useAchievementChecker();

  return (
    <AchievementContext.Provider value={achievementChecker}>
      {children}
    </AchievementContext.Provider>
  );
};
