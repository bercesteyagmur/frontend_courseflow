// types/achievementTypes.ts

export interface AchievementContextType {
  achievement: any | null;
  showPopup: boolean;
  closePopup: () => void;
  checkNow?: () => void;
}
