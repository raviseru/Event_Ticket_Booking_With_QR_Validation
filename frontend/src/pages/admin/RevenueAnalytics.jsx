import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";
import { getRevenueAnalytics } from "../../api/admin"; // 👈 backend API

// 🔹 COLORS
const COLORS = ["#2563eb", "#16a34a", "#f97316", "#9333ea", "#dc2626"];

// 🔹 PERCENT LABEL
const renderLabel = ({ percent }) => `${(percent * 100).toFixed(0)}%`;

export default function RevenueAnalytics() {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    ticketsSold: 0,
    totalEvents: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRevenue() {
      try {
        const res = await getRevenueAnalytics();

        setData(res.data.eventWiseRevenue);
        setStats({
          totalRevenue: res.data.totalRevenue,
          ticketsSold: res.data.ticketsSold,
          totalEvents: res.data.totalEvents,
        });
      } catch (error) {
        alert("Failed to load revenue analytics");
      } finally {
        setLoading(false);
      }
    }

    fetchRevenue();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">
            Revenue Analytics
          </h1>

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
        <h2 className="text-3xl font-bold mb-8">Revenue Overview 📊</h2>

        {loading ? (
          <p>Loading analytics...</p>
        ) : (
          <>
            {/* KPI CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white p-6 rounded-xl shadow">
                <p className="text-gray-500">Total Revenue</p>
                <h3 className="text-3xl font-bold text-green-600">
                  ₹{stats.totalRevenue}
                </h3>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <p className="text-gray-500">Tickets Sold</p>
                <h3 className="text-3xl font-bold">{stats.ticketsSold}</h3>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <p className="text-gray-500">Total Events</p>
                <h3 className="text-3xl font-bold">{stats.totalEvents}</h3>
              </div>
            </div>

            {/* DONUT CHART */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-2xl font-extrabold mb-6">
                Event-wise Revenue Distribution
              </h3>

              {data.length === 0 ? (
                <p className="text-gray-500">No revenue data available</p>
              ) : (
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={120}
                        label={renderLabel}
                        labelLine={false}
                      >
                        {data.map((_, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
