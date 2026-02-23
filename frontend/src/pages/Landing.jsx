import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* NAVBAR */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">Eventify</h1>

          <nav className="space-x-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600">
              Home
            </Link>
            <Link to="/login" className="text-gray-600 hover:text-blue-600">
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Register
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-5xl font-bold leading-tight">
            Book Events. <span className="text-blue-600">Manage Tickets.</span>
            <br />
            Validate with QR Codes.
          </h2>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            A complete event ticket booking platform with secure QR-based
            validation and powerful admin dashboards.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            {/* ✅ NEW USER */}
            <Link
              to="/register"
              className="px-6 py-3 bg-blue-600 text-white rounded-xl text-lg hover:bg-blue-700"
            >
              Get Started
            </Link>

            {/* ✅ ADMIN LOGIN */}
            <Link
              to="/login"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-xl text-lg hover:bg-blue-50"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">
            Core Features
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-xl text-center">
              <h4 className="text-xl font-semibold mb-2">🎟 Easy Booking</h4>
              <p className="text-gray-600">
                Browse events and book tickets easily from the user dashboard.
              </p>
            </div>

            <div className="p-6 border rounded-xl text-center">
              <h4 className="text-xl font-semibold mb-2">
                📱 QR Code Validation
              </h4>
              <p className="text-gray-600">
                Secure QR-based ticket scanning using real-time camera access.
              </p>
            </div>

            <div className="p-6 border rounded-xl text-center">
              <h4 className="text-xl font-semibold mb-2">📊 Admin Analytics</h4>
              <p className="text-gray-600">
                Event-wise revenue analytics with visual dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE PLATFORM */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12">
            Explore the Platform
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Link
              to="/user/dashboard"
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg"
            >
              <h4 className="text-xl font-semibold mb-2">User Dashboard</h4>
              <p className="text-gray-600">
                Book events, view tickets, and manage bookings.
              </p>
            </Link>

            <Link
              to="/admin/dashboard"
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg"
            >
              <h4 className="text-xl font-semibold mb-2">Admin Dashboard</h4>
              <p className="text-gray-600">
                Manage events, validate tickets, and track revenue.
              </p>
            </Link>

            <Link
              to="/admin/validate"
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg"
            >
              <h4 className="text-xl font-semibold mb-2">QR Validation</h4>
              <p className="text-gray-600">
                Scan QR codes using camera to validate entry.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-10">How It Works</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-4">
              <p className="text-4xl mb-2">1️⃣</p>
              <p>Register as User</p>
            </div>
            <div className="p-4">
              <p className="text-4xl mb-2">2️⃣</p>
              <p>Book Event Ticket</p>
            </div>
            <div className="p-4">
              <p className="text-4xl mb-2">3️⃣</p>
              <p>Receive QR Code</p>
            </div>
            <div className="p-4">
              <p className="text-4xl mb-2">4️⃣</p>
              <p>Admin Validates Entry</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-6">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500">
          © 2025 Eventify · Final Year Project · Built by Ravi
        </div>
      </footer>
    </div>
  );
}
