import { Link } from "react-router-dom";

export default function UserProfile() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">User Profile</h1>

          <Link
            to="/user/dashboard"
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            ← Back
          </Link>
        </div>
      </header>

      {/* PROFILE CARD */}
      <main className="max-w-xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow p-8 text-center">
          {/* AVATAR */}
          <div className="w-24 h-24 mx-auto rounded-full bg-green-600 text-white flex items-center justify-center text-3xl font-bold">
            U
          </div>

          <h2 className="text-2xl font-bold mt-4">User Name</h2>

          <p className="text-gray-500">user@example.com</p>

          <span className="inline-block mt-3 px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm">
            USER
          </span>

          {/* DETAILS */}
          <div className="mt-8 text-left space-y-4">
            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="font-semibold">User Name</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-semibold">user@example.com</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Role</p>
              <p className="font-semibold">User</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
