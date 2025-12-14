import API from "./API";

export const getAllUsers = async () => {
  const response = await API.get("/admin/users");
  return response.data;
};

export const deleteUserById = async (id) => {
  await API.delete(`/admin/users/${id}`);
};
