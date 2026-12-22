import { apiRequest } from "./client.js";

export const fetchResources = (params = {}) => {
  const search = new URLSearchParams();
  if (params.type) search.set("type", params.type);
  if (params.available) search.set("available", params.available);
  const query = search.toString();
  return apiRequest(`/resources${query ? `?${query}` : ""}`);
};

export const fetchResourceById = (id) => apiRequest(`/resources/${id}`);

export const createResource = (payload) =>
  apiRequest("/resources", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const deleteResource = (id) =>
  apiRequest(`/resources/${id}`, {
    method: "DELETE",
  });
