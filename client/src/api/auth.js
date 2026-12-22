import { apiRequest } from "./client.js";

export const registerUser = (payload) =>
  apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const loginUser = (payload) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const fetchCurrentUser = () => apiRequest("/auth/me");
