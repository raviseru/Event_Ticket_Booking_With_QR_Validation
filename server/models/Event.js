const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true, default: "No description provided." },
  date: { type: String, required: true },
  time: { type: String, required: true, default: "18:00" },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  availableTickets: { type: Number, required: true, default: 100 },
  bookedSeats: { type: [String], default: [] },
  image: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);
