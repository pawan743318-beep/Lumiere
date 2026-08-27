import { useEffect, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  RefreshCw,
  User,
  Mail,
  Phone,
  BedDouble,
  Check,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../api";

const money = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN")}`;

export default function AdminBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login", { replace: true });
      return;
    }

    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/bookings");

      setBookings(response.data || []);
    } catch (err) {
      console.error("Fetch bookings error:", err);

      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        setError(
          "You are not authorized to view bookings."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to load bookings."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (bookingId, status) => {
    try {
      setUpdating(bookingId);
      setError("");

      const response = await API.patch(
        `/bookings/${bookingId}/status`,
        { status }
      );

      setBookings((previous) =>
        previous.map((booking) =>
          booking._id === bookingId
            ? {
                ...booking,
                ...response.data.booking,
              }
            : booking
        )
      );
    } catch (err) {
      console.error("Update booking error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to update booking status."
      );
    } finally {
      setUpdating("");
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "confirmed":
        return "booking-status confirmed";

      case "cancelled":
        return "booking-status cancelled";

      case "completed":
        return "booking-status completed";

      default:
        return "booking-status pending";
    }
  };

  return (
    <Layout>
      <main className="admin-page">

        {/* HERO */}

        <section className="admin-hero">
          <div className="container admin-hero-inner">

            <div>
              <Link
                to="/admin"
                className="back-link"
              >
                <ChevronLeft size={16} />
                Back to dashboard
              </Link>

              <span className="eyebrow">
                LUMIÈRE · RESERVATIONS
              </span>

              <h1>
                Guest <em>bookings.</em>
              </h1>

              <p>
                View and manage reservations
                made by your guests.
              </p>
            </div>

            <div className="admin-hero-action">
              <button
                className="btn btn-dark"
                onClick={fetchBookings}
                type="button"
                disabled={loading}
              >
                <RefreshCw
                  size={17}
                  className={
                    loading ? "spin" : ""
                  }
                />
                Refresh
              </button>
            </div>

          </div>
        </section>

        {/* CONTENT */}

        <section className="container admin-content">

          {/* STATS */}

          <div className="admin-stats">

            <div className="admin-stat">
              <div className="admin-stat-icon">
                <CalendarDays size={21} />
              </div>

              <div>
                <span>Total bookings</span>
                <strong>
                  {loading ? "—" : bookings.length}
                </strong>
              </div>
            </div>

            <div className="admin-stat">
              <div className="admin-stat-icon">
                <Check size={21} />
              </div>

              <div>
                <span>Confirmed</span>
                <strong>
                  {loading
                    ? "—"
                    : bookings.filter(
                        (b) =>
                          b.status ===
                          "confirmed"
                      ).length}
                </strong>
              </div>
            </div>

            <div className="admin-stat">
              <div className="admin-stat-icon">
                <User size={21} />
              </div>

              <div>
                <span>Guests</span>
                <strong>
                  {loading
                    ? "—"
                    : bookings.reduce(
                        (total, booking) =>
                          total +
                          Number(
                            booking.guests || 0
                          ),
                        0
                      )}
                </strong>
              </div>
            </div>

          </div>

          {/* ERROR */}

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          {/* BOOKING LIST */}

          <div className="admin-section">

            <div className="admin-section-head">

              <div>
                <span className="eyebrow">
                  RESERVATIONS
                </span>

                <h2>
                  Guest bookings
                </h2>
              </div>

            </div>

            {loading ? (

              <div className="admin-empty">
                <RefreshCw
                  size={24}
                  className="spin"
                />

                <p>
                  Loading bookings...
                </p>
              </div>

            ) : bookings.length === 0 ? (

              <div className="admin-empty">

                <div className="admin-empty-icon">
                  <CalendarDays size={28} />
                </div>

                <h3>
                  No bookings yet
                </h3>

                <p>
                  Guest reservations will appear
                  here when someone books a room.
                </p>

                <Link
                  to="/rooms"
                  className="btn btn-dark"
                >
                  View rooms
                </Link>

              </div>

            ) : (

              <div className="admin-booking-list">

                {bookings.map((booking) => (

                  <article
                    className="admin-booking"
                    key={booking._id}
                  >

                    {/* TOP */}

                    <div className="admin-booking-head">

                      <div>
                        <span className="eyebrow">
                          BOOKING
                        </span>

                        <strong>
                          #{booking._id.slice(-8)}
                        </strong>
                      </div>

                      <span
                        className={getStatusClass(
                          booking.status
                        )}
                      >
                        {booking.status ||
                          "pending"}
                      </span>

                    </div>

                    {/* MAIN */}

                    <div className="admin-booking-grid">

                      {/* GUEST */}

                      <div className="booking-detail">

                        <User size={18} />

                        <div>
                          <small>
                            Guest
                          </small>

                          <strong>
                            {booking.guestName ||
                              booking.user?.name ||
                              "—"}
                          </strong>
                        </div>

                      </div>

                      <div className="booking-detail">

                        <Mail size={18} />

                        <div>
                          <small>
                            Email
                          </small>

                          <strong>
                            {booking.guestEmail ||
                              booking.user?.email ||
                              "—"}
                          </strong>
                        </div>

                      </div>

                      <div className="booking-detail">

                        <Phone size={18} />

                        <div>
                          <small>
                            Phone
                          </small>

                          <strong>
                            {booking.guestPhone ||
                              "—"}
                          </strong>
                        </div>

                      </div>

                      {/* ROOM */}

                      <div className="booking-detail">

                        <BedDouble size={18} />

                        <div>
                          <small>
                            Room
                          </small>

                          <strong>
                            {booking.room?.name ||
                              "Room unavailable"}
                          </strong>

                          {booking.room?.type && (
                            <span>
                              {booking.room.type}
                            </span>
                          )}
                        </div>

                      </div>

                      {/* DATES */}

                      <div className="booking-detail">

                        <CalendarDays size={18} />

                        <div>
                          <small>
                            Check-in
                          </small>

                          <strong>
                            {formatDate(
                              booking.checkIn
                            )}
                          </strong>
                        </div>

                      </div>

                      <div className="booking-detail">

                        <CalendarDays size={18} />

                        <div>
                          <small>
                            Check-out
                          </small>

                          <strong>
                            {formatDate(
                              booking.checkOut
                            )}
                          </strong>
                        </div>

                      </div>

                      {/* GUEST COUNT */}

                      <div className="booking-detail">

                        <User size={18} />

                        <div>
                          <small>
                            Guests
                          </small>

                          <strong>
                            {booking.guests || 1}
                          </strong>
                        </div>

                      </div>

                      {/* TOTAL */}

                      <div className="booking-detail">

                        <div>
                          <small>
                            Total amount
                          </small>

                          <strong>
                            {money(
                              booking.totalAmount
                            )}
                          </strong>
                        </div>

                      </div>

                    </div>

                    {/* ACTIONS */}

                    <div className="admin-booking-actions">

                      <span>
                        Booked{" "}
                        {formatDate(
                          booking.createdAt
                        )}
                      </span>

                      <div>

                        {booking.status !==
                          "confirmed" && (
                          <button
                            type="button"
                            className="booking-confirm-btn"
                            disabled={
                              updating ===
                              booking._id
                            }
                            onClick={() =>
                              updateStatus(
                                booking._id,
                                "confirmed"
                              )
                            }
                          >
                            <Check size={15} />
                            Confirm
                          </button>
                        )}

                        {booking.status !==
                          "cancelled" && (
                          <button
                            type="button"
                            className="booking-cancel-btn"
                            disabled={
                              updating ===
                              booking._id
                            }
                            onClick={() =>
                              updateStatus(
                                booking._id,
                                "cancelled"
                              )
                            }
                          >
                            <X size={15} />
                            Cancel
                          </button>
                        )}

                      </div>

                    </div>

                  </article>

                ))}

              </div>

            )}

          </div>

        </section>

      </main>
    </Layout>
  );
}