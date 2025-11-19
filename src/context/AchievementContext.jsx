import { createContext } from "react";
import { useAchievementChecker } from "../hooks/useAchievementChecker.js";

export const AchievementContext = createContext(null);

export const AchievementProvider = ({ children }) => {
  const achievementChecker = useAchievementChecker();

  return (
    <AchievementContext.Provider value={achievementChecker}>
      {children}
    </AchievementContext.Provider>
  );
};
