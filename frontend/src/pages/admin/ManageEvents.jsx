import { useState } from "react";
import { Link } from "react-router-dom";

export default function ManageEvents() {
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const openCreate = () => {
    setEditingEvent(null);
    setShowModal(true);
  };

  const openEdit = (event) => {
    setEditingEvent(event);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Manage Events</h1>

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
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Events</h2>
          <button
            onClick={openCreate}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            + Create Event
          </button>
        </div>

        {/* EVENTS TABLE */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Location</th>
                <th className="text-left p-4">Price</th>
                <th className="text-left p-4">Seats</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* ROW */}
              <tr className="border-t">
                <td className="p-4">Tech Conference 2025</td>
                <td className="p-4">Bangalore</td>
                <td className="p-4">₹499</td>
                <td className="p-4">120</td>
                <td className="p-4 space-x-2">
                  <button
                    onClick={() =>
                      openEdit({
                        name: "Tech Conference 2025",
                        location: "Bangalore",
                        price: 499,
                        seats: 120,
                      })
                    }
                    className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-4">
              {editingEvent ? "Edit Event" : "Create Event"}
            </h3>

            <form className="space-y-3">
              <input
                type="text"
                placeholder="Event Name"
                defaultValue={editingEvent?.name || ""}
                className="w-full border rounded-lg px-4 py-2"
              />
              <input
                type="text"
                placeholder="Location"
                defaultValue={editingEvent?.location || ""}
                className="w-full border rounded-lg px-4 py-2"
              />
              <input
                type="number"
                placeholder="Price"
                defaultValue={editingEvent?.price || ""}
                className="w-full border rounded-lg px-4 py-2"
              />
              <input
                type="number"
                placeholder="Total Seats"
                defaultValue={editingEvent?.seats || ""}
                className="w-full border rounded-lg px-4 py-2"
              />

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
