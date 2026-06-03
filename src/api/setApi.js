import { api } from "./client";

export async function getNotes() {
  const { data } = await api.get("/notes");
  return data;
}

export async function createNotes(newNote) {
  const { data } = await api.post("/notes", newNote);
  return data;
}

export async function deleteNotes(id) {
  await api.delete(`/notes/${id}`);
}

export async function updateNotes({ id, ...body }) {
  const { data } = await api.patch(`/notes/${id}`, body);
  return data;
}
