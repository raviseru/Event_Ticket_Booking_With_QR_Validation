const qrcode = require("qrcode");
const Ticket = require("../models/Ticket");
const Event = require("../models/Event");
const sendEmail = require("../utils/sendEmail");

// CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const { eventId, seats = [] } = req.body;
    const quantity = seats.length || req.body.quantity || 1;

    if (seats.length === 0 && !req.body.quantity) {
       return res.status(400).json({ message: "Please select at least one seat!" });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.availableTickets < quantity) {
      return res.status(400).json({ message: `Only ${event.availableTickets} tickets available!` });
    }

    if (seats.length > 0) {
      const alreadyBooked = seats.some((seat) => (event.bookedSeats || []).includes(seat));
      if (alreadyBooked) {
        return res.status(400).json({ message: "One or more selected seats are already booked!" });
      }
    }

    const amount = event.price * quantity;

    const options = {
      amount: amount * 100, // paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    // MOCK: Generate order internally
    const order = {
      id: `mock_order_${Date.now()}`,
      amount: options.amount,
      currency: options.currency
    };

    res.status(200).json({
      success: true,
      order,
      event,
      amount,
      seats,
      quantity
    });
  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ success: false, message: "Order creation failed" });
  }
};

// VERIFY PAYMENT + SAVE TICKET
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      eventId,
      seats = []
    } = req.body;

    const quantity = seats.length > 0 ? seats.length : (req.body.quantity || 1);

    // MOCK: Trust the incoming local signature
    if (razorpay_signature !== "mock_signature_valid") {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (seats.length > 0) {
      const alreadyBooked = seats.some((seat) => (event.bookedSeats || []).includes(seat));
      if (alreadyBooked) {
        return res.status(400).json({
          success: false,
          message: "Seats were booked by someone else during the transaction, please contact support for a refund.",
        });
      }
      if (!event.bookedSeats) event.bookedSeats = [];
      event.bookedSeats.push(...seats);
    }
    
    event.availableTickets -= quantity;
    await event.save();

    const totalAmount = event.price * quantity;

    const qrPayload = JSON.stringify({
      userId: req.user._id,
      eventId: event._id,
      seats,
      timestamp: Date.now(),
      nonce: Math.random().toString(36).substring(2, 10)
    });

    const qrCode = await qrcode.toDataURL(qrPayload);

    const ticket = await Ticket.create({
      userId: req.user._id,
      eventId: eventId,
      seats,
      quantity,
      paymentStatus: "paid",
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      totalAmount,
      purchasePrice: totalAmount,
      qrData: qrPayload
    });

    try {
      const emailHtml = `
        <div style="font-family: sans-serif; text-align: center; color: #333;">
          <h1 style="color: #4F46E5;">Your Tickets for ${event.title} are Confirmed!</h1>
          <p>Dear ${req.user.name},</p>
          <p>Thank you for booking <strong>${quantity}</strong> ticket(s) to <strong>${event.title}</strong>.</p>
          <div style="background: #f3f4f6; margin: 20px auto; padding: 20px; border-radius: 10px; max-width: 400px; text-align: left;">
            <p><strong>Date:</strong> ${new Date(event.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${event.time}</p>
            <p><strong>Location:</strong> ${event.location}</p>
            ${seats.length > 0 ? `<p><strong>Seats:</strong> ${seats.join(", ")}</p>` : ''}
            <p><strong>Total Price:</strong> ₹${totalAmount}</p>
            <p><strong>Payment ID:</strong> ${razorpay_payment_id}</p>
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
              path: qrCode,
              cid: 'ticket-qrcode'
            }
          ]
        });
      }
    } catch (emailErr) {
      console.error("Email sending failed:", emailErr);
    }

    res.status(200).json({
      success: true,
      message: "Payment verified and ticket booked successfully",
      ticket,
    });
  } catch (error) {
    console.error("Verify Payment Error:", error);
    res.status(500).json({ success: false, message: "Payment verification failed" });
  }
};
