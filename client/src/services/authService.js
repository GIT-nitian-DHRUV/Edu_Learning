// client/src/services/authService.js
import api from "./api";

export async function registerUser({ name, email, password, role }) {
  const res = await api.post("/auth/register", { name, email, password, role });
  return res.data; // { token, user }
}

export async function loginUser({ email, password }) {
  const res = await api.post("/auth/login", { email, password });
  return res.data; // { token, user }
}