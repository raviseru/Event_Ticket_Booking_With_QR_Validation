import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import QRCode from "react-qr-code";

export default function BookingSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Booking data passed from booking API response
  const booking = location.state?.booking;

  // 🔐 Prevent direct access to this page
  useEffect(() => {
    if (!booking) {
      navigate("/user/dashboard");
    }
  }, [booking, navigate]);

  if (!booking) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-6 text-center">
        {/* SUCCESS ICON */}
        <div className="text-green-600 text-5xl mb-3">✅</div>

        <h2 className="text-3xl font-bold mb-2">Booking Successful!</h2>

        <p className="text-gray-600 mb-6">
          Your ticket has been booked successfully.
        </p>

        {/* EVENT DETAILS */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
          <p className="font-semibold">
            🎫 Event: <span className="text-gray-700">{booking.eventName}</span>
          </p>

          <p className="mt-1">
            🎟 Tickets: <span className="font-semibold">{booking.tickets}</span>
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Booking ID: {booking.bookingId}
          </p>
        </div>

        {/* QR CODE */}
        <div className="flex justify-center mb-4">
          <div className="p-3 border rounded-xl">
            <QRCode value={`BOOKING:${booking.bookingId}`} size={160} />
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-6">
          Show this QR code at the event entry
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-3">
          <Link
            to="/user/bookings"
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            View My Bookings
          </Link>

          <Link
            to="/user/dashboard"
            className="w-full px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
