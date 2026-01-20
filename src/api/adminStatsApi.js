import API from "./API";

export async function getUserStats() {
  const res = await API.get("/admin/stats/users");
  return res.data;
}

export async function getCourseStats() {
  const res = await API.get("/admin/stats/courses");
  return res.data;
}
