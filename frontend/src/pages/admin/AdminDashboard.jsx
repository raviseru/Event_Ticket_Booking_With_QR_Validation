import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Eventify Admin</h1>

          <div className="flex items-center gap-4">
            {/* ✅ PROFILE (CLICKABLE) */}
            <Link
              to="/admin/profile"
              className="flex items-center gap-2 hover:opacity-80"
            >
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                A
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold">Admin</p>
                <p className="text-xs text-gray-500">Administrator</p>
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
        <h2 className="text-3xl font-bold mb-8">Admin Dashboard 👑</h2>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Total Events</p>
            <h3 className="text-3xl font-bold">12</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Total Revenue</p>
            <h3 className="text-3xl font-bold text-green-600">₹48,500</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Tickets Sold</p>
            <h3 className="text-3xl font-bold">320</h3>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* MANAGE EVENTS */}
          <Link
            to="/admin/events"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2">Manage Events</h3>
            <p className="text-gray-600">Create, update, and delete events.</p>
          </Link>

          {/* MY EVENTS */}
          <Link
            to="/admin/my-events"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg border-l-4 border-blue-600"
          >
            <h3 className="text-xl font-semibold mb-2">My Events</h3>
            <p className="text-gray-600">View all events created by you.</p>
          </Link>

          {/* VALIDATE TICKETS */}
          <Link
            to="/admin/validate"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2">Validate Tickets</h3>
            <p className="text-gray-600">Scan QR codes to allow entry.</p>
          </Link>

          {/* REVENUE */}
          <Link
            to="/admin/revenue"
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2">Revenue Analytics</h3>
            <p className="text-gray-600">
              View revenue and event-wise reports.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
