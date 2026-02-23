import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/user/UserDashboard";
import MyBookings from "./pages/user/MyBookings";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ValidateTicket from "./pages/admin/ValidateTicket";
import ManageEvents from "./pages/admin/ManageEvents";
import RevenueAnalytics from "./pages/admin/RevenueAnalytics";
import UserProfile from "./pages/user/UserProfile";
import AdminProfile from "./pages/admin/AdminProfile";
import MyEvents from "./pages/admin/MyEvents";
import BookingSuccess from "./pages/user/BookingSuccess";
import ProtectedRoute from "./routes/ProtectedRoute";
import Unauthorized from "./pages/Unauthorized";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/user/dashboard" element={<UserDashboard />} />
      <Route path="/user/bookings" element={<MyBookings />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/validate" element={<ValidateTicket />} />
      <Route path="/admin/events" element={<ManageEvents />} />
      <Route path="/admin/revenue" element={<RevenueAnalytics />} />
      <Route path="/user/profile" element={<UserProfile />} />
      <Route path="/admin/profile" element={<AdminProfile />} />
      <Route path="/admin/my-events" element={<MyEvents />} />
      <Route path="/booking/success" element={<BookingSuccess />} />

      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/user/bookings"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <MyBookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/booking/success"
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <BookingSuccess />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/events"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <ManageEvents />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/my-events"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <MyEvents />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/validate"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <ValidateTickets />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/revenue"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <RevenueAnalytics />
          </ProtectedRoute>
        }
      />
      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>
  );
}
