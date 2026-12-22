import { apiRequest } from "./client.js";

export const fetchEvents = () => apiRequest("/events");

export const fetchEventById = (id) => apiRequest(`/events/${id}`);

export const createEvent = (payload) =>
  apiRequest("/events", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const toggleEventRsvp = (id) =>
  apiRequest(`/events/${id}/rsvp`, {
    method: "POST",
  });

export const deleteEvent = (id) =>
  apiRequest(`/events/${id}`, {
    method: "DELETE",
  });
