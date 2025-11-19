import API from "./API.js";

export const getUserAchievements = async (userId) => {
  try {
    const response = await API.get(`/achievements/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching user achievements:", error);
    throw error;
  }
};
