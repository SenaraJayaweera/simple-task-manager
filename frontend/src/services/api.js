import axios from "axios";

const API_URL = "http://localhost:5000/tasks";

const getAuthHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
});

export const getTasks = () => axios.get(API_URL, getAuthHeader());
export const addTask = (task) => axios.post(API_URL, task, getAuthHeader());
export const updateTask = (id, task) => axios.put(`${API_URL}/${id}`, task, getAuthHeader());
export const deleteTask = (id) => axios.delete(`${API_URL}/${id}`, getAuthHeader());