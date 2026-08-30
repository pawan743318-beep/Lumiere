import { useEffect, useState } from "react";
import {
  BedDouble,
  CalendarDays,
  ChevronRight,
  DoorOpen,
  Mail,
  Plus,
  RefreshCw,
  Users,
  Clock3,
  Trash2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../api";

const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function Admin() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);
  const [bookingsLoading, setBookingsLoading] = useState(true);

  const [error, setError] = useState("");
  const [bookingError, setBookingError] = useState("");

  const [updatingBooking, setUpdatingBooking] = useState(null);
  const [deletingRoom, setDeletingRoom] = useState(null);

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  // =====================================================
  // AUTH CHECK
  // =====================================================

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login", { replace: true });
      return;
    }

    fetchDashboard();
  }, []);

  // =====================================================
  // FETCH ROOMS
  // =====================================================

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/rooms");

      setRooms(response.data || []);
    } catch (err) {
      console.error("Rooms error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load rooms."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // FETCH BOOKINGS
  // =====================================================

  const fetchBookings = async () => {
    try {
      setBookingsLoading(true);
      setBookingError("");

      const response = await API.get("/bookings");

      setBookings(response.data || []);
    } catch (err) {
      console.error("Bookings error:", err);

      setBookingError(
        err.response?.data?.message ||
          "Unable to load bookings."
      );
    } finally {
      setBookingsLoading(false);
    }
  };

  // =====================================================
  // FETCH EVERYTHING
  // =====================================================

  const fetchDashboard = async () => {
    await Promise.all([
      fetchRooms(),
      fetchBookings(),
    ]);
  };

  // =====================================================
  // UPDATE BOOKING STATUS
  // =====================================================

  const updateBookingStatus = async (
    bookingId,
    status
  ) => {
    try {
      setUpdatingBooking(bookingId);

      await API.patch(
        `/bookings/${bookingId}/status`,
        {
          status,
        }
      );

      setBookings((previous) =>
        previous.map((booking) =>
          booking._id === bookingId
            ? {
                ...booking,
                status,
              }
            : booking
        )
      );
    } catch (err) {
      console.error(
        "Status update error:",
        err
      );

      alert(
        err.response?.data?.message ||
          "Failed to update booking status."
      );
    } finally {
      setUpdatingBooking(null);
    }
  };

  // =====================================================
  // DELETE ROOM
  // =====================================================

  const deleteRoom = async (roomId) => {
    const room = rooms.find(
      (item) => item._id === roomId
    );

    const confirmed = window.confirm(
      `Are you sure you want to delete "${room?.name || "this room"}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingRoom(roomId);
      setError("");

      await API.delete(`/rooms/${roomId}`);

      // Remove the deleted room immediately
      // from the dashboard without refreshing.
      setRooms((previous) =>
        previous.filter(
          (item) => item._id !== roomId
        )
      );
    } catch (err) {
      console.error(
        "Delete room error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to delete room."
      );
    } finally {
      setDeletingRoom(null);
    }
  };

  // =====================================================
  // STATISTICS
  // =====================================================

  const totalRooms = rooms.length;

  const availableRooms = rooms.filter(
    (room) => room.available !== false
  ).length;

  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) =>
      !booking.status ||
      booking.status === "pending"
  ).length;

  return (
    <Layout>
      <main className="admin-page">

        {/* =================================================
            ADMIN HERO
        ================================================= */}

        <section className="admin-hero">
          <div className="container admin-hero-inner">

            <div>
              <span className="eyebrow">
                LUMIÈRE · ADMINISTRATION
              </span>

              <h1>
                Welcome back,
                <br />
                <em>
                  {user?.name || "Admin"}.
                </em>
              </h1>

              <p>
                Manage your rooms, reservations and
                guest experience from one place.
              </p>
            </div>

            <div className="admin-hero-action">
              <Link
                to="/admin/rooms/new"
                className="btn btn-dark"
              >
                <Plus size={18} />
                Add a room
              </Link>
            </div>

          </div>
        </section>

        {/* =================================================
            DASHBOARD
        ================================================= */}

        <section className="container admin-content">

          {/* =================================================
              STAT CARDS
          ================================================= */}

          <div className="admin-stats">

            <div className="admin-stat">
              <div className="admin-stat-icon">
                <BedDouble size={21} />
              </div>

              <div>
                <span>Total rooms</span>

                <strong>
                  {loading ? "—" : totalRooms}
                </strong>
              </div>
            </div>

            <div className="admin-stat">
              <div className="admin-stat-icon">
                <DoorOpen size={21} />
              </div>

              <div>
                <span>Available</span>

                <strong>
                  {loading ? "—" : availableRooms}
                </strong>
              </div>
            </div>

            <div className="admin-stat">
              <div className="admin-stat-icon">
                <CalendarDays size={21} />
              </div>

              <div>
                <span>Bookings</span>

                <strong>
                  {bookingsLoading
                    ? "—"
                    : totalBookings}
                </strong>
              </div>
            </div>

            <div className="admin-stat">
              <div className="admin-stat-icon">
                <Clock3 size={21} />
              </div>

              <div>
                <span>Pending</span>

                <strong>
                  {bookingsLoading
                    ? "—"
                    : pendingBookings}
                </strong>
              </div>
            </div>

          </div>

          {/* =================================================
              BOOKINGS
          ================================================= */}

          <div className="admin-section">

            <div className="admin-section-head">

              <div>
                <span className="eyebrow">
                  RESERVATIONS
                </span>

                <h2>Guest bookings</h2>
              </div>

              <button
                className="admin-refresh"
                onClick={fetchBookings}
                type="button"
                disabled={bookingsLoading}
              >
                <RefreshCw
                  size={16}
                  className={
                    bookingsLoading
                      ? "spin"
                      : ""
                  }
                />

                Refresh
              </button>

            </div>

            {bookingError && (
              <div className="admin-error">
                {bookingError}
              </div>
            )}

            {bookingsLoading ? (

              <div className="admin-empty">
                <RefreshCw
                  size={24}
                  className="spin"
                />

                <p>Loading bookings...</p>
              </div>

            ) : bookings.length === 0 ? (

              <div className="admin-empty">

                <div className="admin-empty-icon">
                  <CalendarDays size={28} />
                </div>

                <h3>No bookings yet</h3>

                <p>
                  Reservations made by guests
                  will appear here.
                </p>

              </div>

            ) : (

              <div className="admin-booking-list">

                {bookings.map((booking) => (

                  <div
                    className="admin-booking"
                    key={booking._id}
                  >

                    <div className="admin-booking-icon">
                      <CalendarDays size={21} />
                    </div>

                    <div className="admin-booking-info">

                      <span className="booking-label">
                        GUEST
                      </span>

                      <h3>
                        {booking.guestName ||
                          booking.user?.name ||
                          "Guest"}
                      </h3>

                      <p>
                        {booking.guestEmail ||
                          booking.user?.email ||
                          "No email"}
                      </p>

                      {booking.guestPhone && (
                        <p>
                          {booking.guestPhone}
                        </p>
                      )}

                    </div>

                    <div className="admin-booking-room">

                      <span className="booking-label">
                        ROOM
                      </span>

                      <strong>
                        {booking.room?.name ||
                          "Room"}
                      </strong>

                      <small>
                        {booking.room?.type || ""}
                      </small>

                    </div>

                    <div className="admin-booking-dates">

                      <span className="booking-label">
                        STAY
                      </span>

                      <strong>
                        {formatDate(
                          booking.checkIn
                        )}
                      </strong>

                      <small>
                        to{" "}
                        {formatDate(
                          booking.checkOut
                        )}
                      </small>

                    </div>

                    <div className="admin-booking-guests">

                      <span className="booking-label">
                        GUESTS
                      </span>

                      <strong>
                        <Users size={15} />
                        {booking.guests || 1}
                      </strong>

                    </div>

                    <div className="admin-booking-price">

                      <span className="booking-label">
                        TOTAL
                      </span>

                      <strong>
                        {money(
                          booking.totalAmount
                        )}
                      </strong>

                    </div>

                    <div className="admin-booking-status">

                      <span className="booking-label">
                        STATUS
                      </span>

                      <select
                        value={
                          booking.status ||
                          "pending"
                        }
                        disabled={
                          updatingBooking ===
                          booking._id
                        }
                        onChange={(e) =>
                          updateBookingStatus(
                            booking._id,
                            e.target.value
                          )
                        }
                      >
                        <option value="pending">
                          Pending
                        </option>

                        <option value="confirmed">
                          Confirmed
                        </option>

                        <option value="cancelled">
                          Cancelled
                        </option>

                        <option value="completed">
                          Completed
                        </option>
                      </select>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

          {/* =================================================
              ROOM MANAGEMENT
          ================================================= */}

          <div className="admin-section">

            <div className="admin-section-head">

              <div>
                <span className="eyebrow">
                  ROOM MANAGEMENT
                </span>

                <h2>Your rooms</h2>
              </div>

              <button
                className="admin-refresh"
                onClick={fetchRooms}
                type="button"
                disabled={loading}
              >
                <RefreshCw
                  size={16}
                  className={
                    loading ? "spin" : ""
                  }
                />

                Refresh
              </button>

            </div>

            {error && (
              <div className="admin-error">
                {error}
              </div>
            )}

            {loading ? (

              <div className="admin-empty">

                <RefreshCw
                  size={24}
                  className="spin"
                />

                <p>
                  Loading your rooms...
                </p>

              </div>

            ) : rooms.length === 0 ? (

              <div className="admin-empty">

                <div className="admin-empty-icon">
                  <BedDouble size={28} />
                </div>

                <h3>No rooms yet</h3>

                <p>
                  Your hotel doesn't have any
                  rooms in the collection yet.
                </p>

                <Link
                  to="/admin/rooms/new"
                  className="btn btn-dark"
                >
                  <Plus size={17} />
                  Add your first room
                </Link>

              </div>

            ) : (

              <div className="admin-room-list">

                {rooms.map((room) => {

                  const roomImage =
                    room.images?.length > 0
                      ? room.images[0]
                      : room.image;

                  const isDeleting =
                    deletingRoom === room._id;

                  return (
                    <div
                      className="admin-room"
                      key={room._id}
                    >

                      <div className="admin-room-image">

                        {roomImage ? (

                          <img
                            src={
                              roomImage.startsWith(
                                "http"
                              )
                                ? roomImage
                                : `https://lumiere-backend-f2nd.onrender.com${roomImage}`
                            }
                            alt={room.name}
                          />

                        ) : (

                          <BedDouble size={28} />

                        )}

                      </div>

                      <div className="admin-room-info">

                        <span>
                          {room.type}
                        </span>

                        <h3>
                          {room.name}
                        </h3>

                        <p>
                          {money(room.price)}
                          {" / night"} ·{" "}
                          {room.capacity} guests
                        </p>

                      </div>

                      <div
                        className={
                          room.available === false
                            ? "room-status unavailable"
                            : "room-status"
                        }
                      >
                        {room.available === false
                          ? "Unavailable"
                          : "Available"}
                      </div>

                      {/* =================================================
                          DELETE ROOM
                      ================================================= */}

                      <button
                        className="admin-room-delete"
                        type="button"
                        title="Delete room"
                        disabled={isDeleting}
                        onClick={() =>
                          deleteRoom(room._id)
                        }
                      >
                        <Trash2 size={18} />
                      </button>

                      {/* =================================================
                          EDIT ROOM
                      ================================================= */}

                      <button
                        className="admin-room-arrow"
                        type="button"
                        title="Edit room"
                        onClick={() =>
                          navigate(
                            `/admin/rooms/edit/${room._id}`
                          )
                        }
                      >
                        <ChevronRight size={19} />
                      </button>

                    </div>
                  );
                })}

              </div>

            )}

          </div>

          {/* =================================================
              QUICK ACTIONS
          ================================================= */}

          <div className="admin-section">

            <div className="admin-section-head">

              <div>
                <span className="eyebrow">
                  QUICK ACTIONS
                </span>

                <h2>Manage Lumière</h2>
              </div>

            </div>

            <div className="admin-actions">

              <Link
                to="/admin/rooms/new"
                className="admin-action"
              >

                <BedDouble />

                <div>
                  <strong>Add a room</strong>

                  <span>
                    Create a new room or suite
                  </span>
                </div>

                <ChevronRight />

              </Link>

              <div
                className="admin-action"
                onClick={() =>
                  document
                    .querySelector(
                      ".admin-booking-list"
                    )
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
                role="button"
                tabIndex={0}
              >

                <CalendarDays />

                <div>
                  <strong>
                    Manage bookings
                  </strong>

                  <span>
                    View and update guest
                    reservations
                  </span>
                </div>

                <ChevronRight />

              </div>

              <Link
                to="/admin/messages"
                className="admin-action"
              >

                <Mail />

                <div>
                  <strong>
                    Guest messages
                  </strong>

                  <span>
                    View contact enquiries
                  </span>
                </div>

                <ChevronRight />

              </Link>

            </div>

          </div>

        </section>
      </main>
    </Layout>
  );
}