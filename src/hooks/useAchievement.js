// hooks/useAchievement.js
import { useContext } from "react";
import { AchievementContext } from "../context/AchievementContext.jsx";

const useAchievement = () => {
  const context = useContext(AchievementContext);
  return context;
};

export default useAchievement;
