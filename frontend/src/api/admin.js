import api from "./api";

export const validateQr = (qrText) =>
  api.post("/api/admin/validate", { qrText });

export const getTotalRevenue = () => api.get("/api/admin/revenue/total");

export const getRevenueByEvent = () => api.get("/api/admin/revenue/events");
