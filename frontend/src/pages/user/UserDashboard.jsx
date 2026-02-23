import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllEvents } from "../../api/events";
import { bookTicket } from "../../api/bookings";

export default function UserDashboard() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [tickets, setTickets] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // 🔹 Fetch events on load
  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await getAllEvents();
        setEvents(res.data);
      } catch (err) {
        alert("Failed to load events");
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  // 🔹 Confirm booking
  const handleConfirmBooking = async () => {
    try {
      const res = await bookTicket({
        eventId: selectedEvent.id,
        tickets,
      });

      setShowModal(false);

      navigate("/booking/success", {
        state: {
          booking: {
            bookingId: res.data.bookingId,
            eventName: selectedEvent.name,
            tickets,
          },
        },
      });
    } catch (error) {
      alert("Booking failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Eventify</h1>

          <div className="flex items-center gap-4">
            {/* PROFILE */}
            <Link to="/user/profile" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                U
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold">User</p>
                <p className="text-xs text-gray-500">Customer</p>
              </div>
            </Link>

            {/* LOGOUT */}
            <Link
              to="/login"
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Logout
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Available Events</h2>

          <Link
            to="/user/bookings"
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            My Bookings
          </Link>
        </div>

        {loading ? (
          <p>Loading events...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow p-6">
                <h4 className="text-xl font-semibold">{event.name}</h4>
                <p className="text-gray-600 mt-1">📍 {event.location}</p>
                <p className="text-gray-600">💰 ₹{event.price}</p>
                <p className="text-gray-600">
                  🎟 Seats Available: {event.availableSeats}
                </p>

                <button
                  onClick={() => {
                    setSelectedEvent(event);
                    setTickets(1);
                    setShowModal(true);
                  }}
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Book Ticket
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* BOOKING MODAL */}
      {showModal && selectedEvent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h3 className="text-2xl font-bold mb-4">
              Book: {selectedEvent.name}
            </h3>

            <label className="block text-sm font-medium mb-2">
              Number of Tickets
            </label>
            <input
              type="number"
              min="1"
              value={tickets}
              onChange={(e) => setTickets(Number(e.target.value))}
              className="w-full border rounded-lg px-4 py-2 mb-4"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmBooking}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
