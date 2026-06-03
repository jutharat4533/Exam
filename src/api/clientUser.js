import axios from "axios";

export const apiUsers = axios.create({
  baseURL: "https://nest-js-basic-api.onrender.com/users",
});
