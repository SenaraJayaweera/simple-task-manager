import axios from "axios";

const API = "http://localhost:5000/auth";

export async function signup(username, email, password, confirmPassword) {
  return axios.post(`${API}/signup`, { username, email, password, confirmPassword });
}

export async function login(email, password) {
  const { data } = await axios.post(`${API}/login`, { email, password });
  localStorage.setItem("token", data.token);
  return data.user;
}

export function logout() {
  localStorage.removeItem("token");
}
