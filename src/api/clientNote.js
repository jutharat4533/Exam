import axios from "axios";

export const apiNotes = axios.create({
  baseURL: "https://nest-js-basic-api.onrender.com/notes",
});
