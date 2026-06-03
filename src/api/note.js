import { apiNotes } from "./clientNote";

export async function getNote() {
  const { data } = await apiNotes.get("/");
  return data;
}

export async function createNote(newNote) {
  const { data } = await apiNotes.post("/", newNote);
  return data;
}

export async function deleteNote(id) {
  await apiNotes.delete(`/notes/${id}`);
}

export async function updateNote({ id, ...body }) {
  const { data } = await apiNotes.patch(`/notes/${id}`, body);
  return data;
}
