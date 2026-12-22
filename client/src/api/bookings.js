import { apiRequest } from "./client.js";

export const fetchBookings = () => apiRequest("/bookings");

export const createBooking = (payload) =>
  apiRequest("/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateBookingStatus = (id, status) =>
  apiRequest(`/bookings/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });

export const cancelBooking = (id) =>
  apiRequest(`/bookings/${id}/cancel`, {
    method: "PATCH",
  });
