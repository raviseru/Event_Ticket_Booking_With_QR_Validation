const express = require("express");
const Ticket = require("../models/Ticket");
const Event = require("../models/Event");
const { protect, admin } = require("../middleware/authMiddleware");
const qrcode = require("qrcode");
const sendEmail = require("../utils/sendEmail");

const router = express.Router();

// Book a ticket (User)
router.post("/book", protect, async (req, res) => {
  try {
    const { eventId, seats = [] } = req.body;
    const quantity = seats.length;

    if (quantity === 0) {
       return res.status(400).json({ message: "Please select at least one seat!" });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.availableTickets < quantity) {
      return res.status(400).json({ message: `Only ${event.availableTickets} tickets available!` });
    }

    const alreadyBooked = seats.some(seat => (event.bookedSeats || []).includes(seat));
    if (alreadyBooked) {
      return res.status(400).json({ message: "One or more selected seats are already booked!" });
    }

    event.availableTickets -= quantity;
    if (!event.bookedSeats) event.bookedSeats = [];
    event.bookedSeats.push(...seats);
    await event.save();

    const qrPayload = JSON.stringify({
      userId: req.user._id,
      eventId: eventId,
      timestamp: Date.now(),
      seats: seats,
      nonce: Math.random().toString(36).substring(2, 10)
    });
    
    const ticket = await Ticket.create({
      userId: req.user._id,
      eventId,
      seats,
      quantity,
      qrData: qrPayload,
      paymentId: "direct_booking",
      purchasePrice: event.price * quantity
    });

    try {
      const qrImage = await qrcode.toDataURL(ticket.qrData);
      
      const emailHtml = `
        <div style="font-family: sans-serif; text-align: center; color: #333;">
          <h1 style="color: #4F46E5;">Your Tickets for ${event.title} are Confirmed!</h1>
          <p>Dear ${req.user.name},</p>
          <p>Thank you for booking <strong>${quantity}</strong> ticket(s) to <strong>${event.title}</strong>.</p>
          <div style="background: #f3f4f6; margin: 20px auto; padding: 20px; border-radius: 10px; max-width: 400px; text-align: left;">
            <p><strong>Date:</strong> ${new Date(event.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${event.time}</p>
            <p><strong>Location:</strong> ${event.location}</p>
            <p><strong>Seats:</strong> ${seats.join(", ")}</p>
            <p><strong>Total Price:</strong> $${(event.price * quantity).toFixed(2)}</p>
          </div>
          <p>Please present the QR code below at the venue entrance. It is valid for all ${quantity} seat(s).</p>
          <div style="margin: 20px 0;">
            <img src="cid:ticket-qrcode" alt="Ticket QR Code" style="border: 4px solid #fff; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);" />
          </div>
          <p>Enjoy the event!</p>
        </div>
      `;
      
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        await sendEmail({
          email: req.user.email,
          subject: `Ticket Confirmation: ${event.title}`,
          html: emailHtml,
          attachments: [
            {
              filename: 'qrcode.png',
              path: qrImage,
              cid: 'ticket-qrcode'
            }
          ]
        });
      }
    } catch (emailErr) {
      console.error("Email sending failed:", emailErr);
    }

    res.status(201).json({ message: "Tickets booked successfully", ticket });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get My Tickets (User)
router.get("/my-tickets", protect, async (req, res) => {
  try {
    const tickets = await Ticket.find({ userId: req.user._id }).populate("eventId");
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Cancel Ticket (User)
router.delete("/cancel/:id", protect, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    if (ticket.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to cancel this ticket" });
    }

    if (ticket.isUsed) {
      return res.status(400).json({ message: "Cannot cancel a used ticket" });
    }

    const event = await Event.findById(ticket.eventId);
    if (event) {
      event.availableTickets += ticket.quantity;
      if (event.bookedSeats) {
        event.bookedSeats = event.bookedSeats.filter(seat => !ticket.seats.includes(seat));
      }
      await event.save();
    }

    // Prepare cancellation email
    const emailHtml = `
      <div style="font-family: sans-serif; text-align: center; color: #333;">
        <h1 style="color: #EF4444;">Ticket Cancellation Confirmed</h1>
        <p>Dear ${req.user.name},</p>
        <p>Your booking for <strong>${ticket.quantity}</strong> ticket(s) to <strong>${event?.title || 'the event'}</strong> has been successfully cancelled.</p>
        <div style="background: #f3f4f6; margin: 20px auto; padding: 20px; border-radius: 10px; max-width: 400px; text-align: left;">
          <p><strong>Seats Cancelled:</strong> ${(ticket.seats || []).join(", ")}</p>
        </div>
        <p>We hope to see you at future events!</p>
      </div>
    `;

    ticket.status = "cancelled";
    ticket.isUsed = false;
    await ticket.save();

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        await sendEmail({
          email: req.user.email,
          subject: `Ticket Cancellation: ${event?.title || 'Event'}`,
          html: emailHtml
        });
      } catch (emailErr) {
        console.error("Email sending failed:", emailErr);
      }
    }

    res.json({ message: "Ticket cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Validate Ticket (Admin)
router.post("/validate", protect, admin, async (req, res) => {
  try {
    const { qrData } = req.body;

    const ticket = await Ticket.findOne({ qrData });

    if (!ticket) {
      return res.status(404).json({ message: "Invalid ticket QR code" });
    }

    if (ticket.isUsed) {
      return res.status(400).json({ message: "Ticket has already been used!" });
    }

    ticket.isUsed = true;
    await ticket.save();

    await ticket.populate("userId", "name email");
    await ticket.populate("eventId", "title");
    
    res.json({ message: "Ticket validated successfully", ticket });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Get all tickets for analytics
router.get("/", protect, admin, async (req, res) => {
  try {
    const tickets = await Ticket.find({}).populate("userId", "name email").populate("eventId", "title price");
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
