import { Link } from "react-router-dom";

export default function MyEvents() {
  // 🔹 TEMP DATA (later from backend: /api/events/admin/{adminId})
  const myEvents = [
    {
      id: 1,
      name: "Tech Conference 2025",
      location: "Bangalore",
      price: 499,
      seats: 120,
    },
    {
      id: 2,
      name: "Startup Meetup",
      location: "Hyderabad",
      price: 299,
      seats: 80,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">My Events</h1>

          <Link
            to="/admin/dashboard"
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold mb-6">Events Created By You</h2>

        {myEvents.length === 0 ? (
          <p className="text-gray-500">You haven’t created any events yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl shadow p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-semibold">{event.name}</h3>
                  <p className="text-gray-600 mt-1">📍 {event.location}</p>
                  <p className="text-gray-600">💰 ₹{event.price}</p>
                  <p className="text-gray-600">🎟 Seats: {event.seats}</p>
                </div>

                {/* QUICK ACTIONS */}
                <div className="mt-4 flex gap-2">
                  <Link
                    to="/admin/events"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Manage
                  </Link>
                  <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
