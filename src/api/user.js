import { apiUsers } from "./clientUser";

export async function getUser() {
  const { data } = await apiUsers.get("/");
  return data;
}

export async function createUser(newUser) {
  const { data } = await apiUsers.post("/", newUser);
  return data;
}

export async function deleteUser(id) {
  await apiUsers.delete(`/users/${id}`);
}

export async function updateUser({ id, ...body }) {
  const { data } = await apiUsers.patch(`/users/${id}`, body);
  return data;
}
