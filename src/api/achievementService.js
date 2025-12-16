// api/achievementService.js
import API from "./API.js";

const getUserAchievements = async (userId) => {
  try {
    const response = await API.get(`/achievements/user/${userId}`);
    return response.data;
  } catch (error) {
    if (error.response?.status === 403 || error.response?.status === 404) {
      return [];
    }
    console.error("Error fetching user achievements:", error);
    throw error;
  }
};

export default getUserAchievements;
