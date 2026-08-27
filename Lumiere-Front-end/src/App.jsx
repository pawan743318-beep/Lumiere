import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Rooms from "./pages/Rooms";
import RoomDetails from "./pages/RoomDetails";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Account from "./pages/Account";
import Admin from "./pages/Admin"
import AddRoom from "./pages/AddRoom"
import AdminBookings from "./pages/AdminBookings";
import EditRoom from "./pages/EditRoom";
import AdminMessages from "./pages/AdminMessages";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/rooms" element={<Rooms />} />

      <Route
        path="/rooms/:id"
        element={<RoomDetails />}
      />

      <Route
        path="/experience"
        element={<Experience />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="/booking/:id"
        element={<Booking />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* USER ACCOUNT */}
      <Route
        path="/account"
        element={<Account />}
      />

      {/* Fallback */}
      <Route
        path="*"
        element={<Home />}
      />

      <Route
        path="/admin"
        element={<Admin/>}
      />

        <Route
        path="/admin/messages"
        element={<AdminMessages/>}
      />

      <Route
        path="/admin/rooms/new"
        element={<AddRoom/>}
      />
      <Route
        path="/admin/rooms/edit/:id"
        element={<EditRoom/>}
      />

      <Route
        path="/admin/bookings"
        element={<AdminBookings/>}
      />

      
      {/* Fallback */}
      <Route
        path="*"
        element={<Home />}
        />

          
    </Routes>
  );
}