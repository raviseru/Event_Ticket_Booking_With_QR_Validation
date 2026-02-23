import api from "./api";

export const getAllEvents = () => api.get("/api/events");

export const createEvent = (data) => api.post("/api/events", data);

export const getAdminEvents = (adminId) =>
  api.get(`/api/events/admin/${adminId}`);
