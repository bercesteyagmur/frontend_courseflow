import { useEffect, useState, useRef } from "react";
import { getUserAchievements } from "../api/achievementService.js";
import { getUserIdFromToken } from "../api/Jwt.js";
import useAuth from "./useAuth.js";

export const useAchievementChecker = () => {
  const { auth } = useAuth();
  const [newAchievement, setNewAchievement] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const seenIds = useRef(new Set());

  const checkForNewAchievements = async () => {
    if (!auth?.accessToken) {
      return;
    }

    try {
      const userId = getUserIdFromToken(auth.accessToken);
      if (!userId) {
        return;
      }

      const achievements = await getUserAchievements(userId);
      if (!achievements || achievements.length === 0) {
        return;
      }

      // Checks for all achievements earned in the last 15 seconds
      // This allows achievements to persist between redirects
      const now = Date.now();
      const fifteenSecondsAgo = now - 15000;

      // Find the most recent achievement that hasn't been shown
      for (const achievement of achievements) {
        const occurredAt = achievement.occurredAt;
        const isRecentlyEarned = occurredAt && new Date(occurredAt).getTime() >= fifteenSecondsAgo;
        const notSeenBefore = !seenIds.current.has(achievement.id);

        if (notSeenBefore || isRecentlyEarned) {
          seenIds.current.add(achievement.id);
          setNewAchievement(achievement);
          setShowPopup(true);
          break;
        }
      }
    } catch (error) {
      console.error("Error checking achievements:", error);
    }
  };

  // Initialize - mark existing achievements as seen (don't show them)
  // Also check for new achievements after auth changes (like after login)
  useEffect(() => {
    if (!auth?.accessToken) {
      seenIds.current.clear();
      setNewAchievement(null);
      setShowPopup(false);
      return;
    }

    const initAndCheckAchievements = async () => {
      console.log("Checking for achievements after auth change...");
      try {
        const userId = getUserIdFromToken(auth.accessToken);
        console.log("User ID:", userId);
        if (!userId) return;

        const achievements = await getUserAchievements(userId);
        console.log("Fetched achievements:", achievements);
        if (!achievements || achievements.length === 0) return;

        // Mark existing achievements as seen first
        achievements.forEach((a) => {
          const occurredAt = a.occurredAt;
          const now = Date.now();
          const fifteenSecondsAgo = now - 15000;
          
          // Only mark as seen if it's NOT recently earned (older than 15 seconds)
          // This way recently earned achievements will still show
          if (!occurredAt || new Date(occurredAt).getTime() < fifteenSecondsAgo) {
            seenIds.current.add(a.id);
          }
        });

        // Now check for recently earned achievements (earned in last 15 seconds)
        const now = Date.now();
        const fifteenSecondsAgo = now - 15000;

        for (const achievement of achievements) {
          const occurredAt = achievement.occurredAt;
          if (occurredAt) {
            const earnedTime = new Date(occurredAt).getTime();
            const isRecentlyEarned = earnedTime >= fifteenSecondsAgo;
            const notSeenBefore = !seenIds.current.has(achievement.id);

            if (isRecentlyEarned && notSeenBefore) {
              console.log("🎉 Found recently earned achievement:", achievement);
              seenIds.current.add(achievement.id);
              setNewAchievement(achievement);
              setShowPopup(true);
              console.log("Setting showPopup to true");
              break;
            }
          }
        }
      } catch (error) {
        console.error("Error initializing achievements:", error);
      }
    };

    // Add small delay to ensure backend has processed any events
    const timer = setTimeout(() => {
      initAndCheckAchievements();
    }, 1500);

    return () => clearTimeout(timer);
  }, [auth?.accessToken]);

  const closePopup = () => {
    setShowPopup(false);
  };

  return {
    achievement: newAchievement,
    showPopup,
    closePopup,
    checkNow: checkForNewAchievements,
  };
};

