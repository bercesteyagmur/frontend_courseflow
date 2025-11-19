import { createContext, useContext } from "react";
import { useAchievementChecker } from "../hooks/useAchievementChecker.js";

const AchievementContext = createContext(null);

export const AchievementProvider = ({ children }) => {
  const achievementChecker = useAchievementChecker();

  return (
    <AchievementContext.Provider value={achievementChecker}>
      {children}
    </AchievementContext.Provider>
  );
};

export const useAchievement = () => {
  const context = useContext(AchievementContext);
  return context;
};


