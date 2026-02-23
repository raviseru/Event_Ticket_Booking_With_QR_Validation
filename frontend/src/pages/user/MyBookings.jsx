import QRCode from "react-qr-code";
import { Link } from "react-router-dom";

export default function MyBookings() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">My Bookings 🎟️</h2>
        <Link
          to="/user/dashboard"
          className="inline-block mb-6 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          ← Back to Dashboard
        </Link>

        <div className="space-y-6">
          {/* BOOKING CARD */}
          <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row md:items-center md:justify-between">
            {/* LEFT */}
            <div>
              <h3 className="text-xl font-semibold">Tech Conference 2025</h3>
              <p className="text-gray-600 mt-1">📅 Booked on: 12 Jan 2025</p>
              <p className="text-gray-600">🎟 Tickets: 2</p>

              <span className="inline-block mt-2 px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
                ACTIVE
              </span>
            </div>

            {/* RIGHT */}
            <div className="mt-4 md:mt-0 flex flex-col items-center">
              <div className="bg-white p-2 rounded-lg border">
                <QRCode
                  value="BOOKING-12345|EVENT-1|USER-ravi@example.com"
                  size={100}
                />
              </div>

              <p className="text-xs text-gray-500 mt-2">Show at entry</p>
            </div>
          </div>

          {/* USED TICKET */}
          <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row md:items-center md:justify-between opacity-80">
            <div>
              <h3 className="text-xl font-semibold">Music Fest Night</h3>
              <p className="text-gray-600 mt-1">📅 Booked on: 05 Jan 2025</p>
              <p className="text-gray-600">🎟 Tickets: 1</p>

              <span className="inline-block mt-2 px-3 py-1 rounded-full text-sm bg-gray-200 text-gray-700">
                USED
              </span>
            </div>

            <div className="mt-4 md:mt-0 flex flex-col items-center">
              <div className="w-28 h-28 bg-gray-100 flex items-center justify-center rounded-lg text-gray-400 text-sm">
                QR EXPIRED
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
