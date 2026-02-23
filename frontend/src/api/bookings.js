import api from "./api";

export const bookTicket = (data) => api.post("/api/bookings", data);

export const getUserBookings = (userId) =>
  api.get(`/api/bookings/user/${userId}`);
