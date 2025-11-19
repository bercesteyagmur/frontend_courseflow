import { useContext } from "react";
import { AchievementContext } from "../context/AchievementContext.jsx";

export const useAchievement = () => {
  const context = useContext(AchievementContext);
  return context;
};
