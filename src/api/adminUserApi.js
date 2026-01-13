import API from "./API";

export const getAllUsers = async () => {
  const response = await API.get("/admin/users");
  return response.data;
};

export const deleteUserById = async (id) => {
  await API.delete(`/admin/users/${id}`);
};

export const getActiveUsersLast7Days = async () => {
  const response = await API.get("/admin/users/active/last-7-days");
  return response.data;
};

export const getActiveUsersCountLast7Days = async () => {
  const response = await API.get("/admin/users/active/last-7-days/count");
  return response.data;
};