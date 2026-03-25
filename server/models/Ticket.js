const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  seats: { type: [String], required: true },
  quantity: { type: Number, default: 1 },
  qrData: { type: String, required: true },
  isUsed: { type: Boolean, default: false },
  paymentId: { type: String, required: false },
  purchasePrice: { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ["pending", "paid", "failed"], default: "pending" },
  status: { type: String, enum: ["valid", "cancelled"], default: "valid" },
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  totalAmount: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model("Ticket", ticketSchema);
