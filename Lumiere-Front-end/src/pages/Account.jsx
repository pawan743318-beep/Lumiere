import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  LogOut,
  Mail,
  User,
  XCircle,
} from "lucide-react";
import API from "../api";
import Layout from "../components/Layout";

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

const getStatusIcon = (status) => {
  switch (status?.toLowerCase()) {
    case "confirmed":
      return <CheckCircle2 size={17} />;

    case "cancelled":
      return <XCircle size={17} />;

    default:
      return <Clock3 size={17} />;
  }
};

export default function Account() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);
  const [bookingsLoading, setBookingsLoading] =
    useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchAccount = async () => {
      try {
        setLoading(true);
        setError("");

        // Get logged-in user
        const userResponse =
          await API.get("/auth/me");

        setUser(userResponse.data.user);

        // Get customer's bookings
        const bookingsResponse =
          await API.get("/bookings/my");

        setBookings(
          bookingsResponse.data || []
        );
      } catch (error) {
        console.error(
          "Account loading error:",
          error
        );

        if (
          error.response?.status === 401 ||
          error.response?.status === 403
        ) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login");
          return;
        }

        setError(
          error.response?.data?.message ||
            "Failed to load your reservations."
        );
      } finally {
        setLoading(false);
        setBookingsLoading(false);
      }
    };

    fetchAccount();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  if (loading) {
    return (
      <Layout>
        <main className="account-page page">
          <div className="account-loading">
            Loading your account...
          </div>
        </main>
      </Layout>
    );
  }

  if (!user) return null;

  return (
    <Layout>
      <main className="account-page page">

        {/* =========================
            ACCOUNT HERO
        ========================= */}

        <section className="account-hero">
          <div className="container">

            <span className="eyebrow">
              YOUR LUMIÈRE
            </span>

            <h1>
              Welcome,{" "}
              <em>{user.name}</em>
            </h1>

            <p>
              Manage your account and keep track
              of your Lumière stays.
            </p>

          </div>
        </section>

        {/* =========================
            ACCOUNT CONTENT
        ========================= */}

        <section className="container account-content">

          {/* PROFILE */}

          <div className="account-card profile-card">

            <div className="profile-avatar">
              {user.name
                ?.charAt(0)
                .toUpperCase()}
            </div>

            <div className="profile-info">

              <span className="eyebrow">
                PROFILE
              </span>

              <h2>
                {user.name}
              </h2>

              <div className="profile-detail">
                <Mail size={17} />
                <span>
                  {user.email}
                </span>
              </div>

              <div className="profile-detail">
                <User size={17} />
                <span>
                  {user.role === "admin"
                    ? "Administrator"
                    : "Lumière Guest"}
                </span>
              </div>

            </div>

          </div>

          {/* =========================
              RESERVATIONS
          ========================= */}

          <div className="account-card bookings-card">

            <div className="card-heading">

              <div>

                <span className="eyebrow">
                  YOUR STAYS
                </span>

                <h2>
                  Reservations
                </h2>

              </div>

              <CalendarDays size={24} />

            </div>

            {/* ERROR */}

            {error && (
              <div className="account-error">
                {error}
              </div>
            )}

            {/* LOADING */}

            {bookingsLoading ? (
              <div className="empty-bookings">
                <Clock3
                  size={34}
                  className="spin"
                />

                <h3>
                  Loading reservations...
                </h3>

                <p>
                  We're checking your Lumière
                  stays.
                </p>
              </div>
            ) : bookings.length === 0 ? (

              /* NO BOOKINGS */

              <div className="empty-bookings">

                <CalendarDays size={34} />

                <h3>
                  No reservations yet
                </h3>

                <p>
                  Your future stays at Lumière
                  will appear here.
                </p>

                <Link
                  to="/rooms"
                  className="btn btn-dark"
                >
                  Explore rooms
                  <ArrowRight size={17} />
                </Link>

              </div>

            ) : (

              /* BOOKINGS */

              <div className="account-bookings">

                {bookings.map((booking) => {

                  const room =
                    booking.room;

                  const status =
                    booking.status ||
                    "pending";

                  const roomImage =
                    room?.images?.length > 0
                      ? room.images[0]
                      : room?.image;

                  const imageUrl =
                    roomImage
                      ? roomImage.startsWith(
                          "http"
                        )
                        ? roomImage
                        : `https://lumiere-backend-f2nd.onrender.com${roomImage}`
                      : "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=85";

                  return (
                    <article
                      className="account-booking"
                      key={booking._id}
                    >

                      {/* IMAGE */}

                      <div className="account-booking-image">

                        <img
                          src={imageUrl}
                          alt={
                            room?.name ||
                            "Lumière room"
                          }
                        />

                      </div>

                      {/* DETAILS */}

                      <div className="account-booking-details">

                        <div className="account-booking-top">

                          <div>

                            <span className="eyebrow">
                              {room?.type ||
                                "ROOM"}
                            </span>

                            <h3>
                              {room?.name ||
                                "Lumière Room"}
                            </h3>

                          </div>

                          <span
                            className={`booking-status ${status.toLowerCase()}`}
                          >
                            {getStatusIcon(
                              status
                            )}

                            {status
                              .charAt(0)
                              .toUpperCase() +
                              status.slice(1)}
                          </span>

                        </div>

                        {/* DATES */}

                        <div className="account-booking-info">

                          <div>
                            <span>
                              CHECK-IN
                            </span>

                            <strong>
                              {formatDate(
                                booking.checkIn
                              )}
                            </strong>
                          </div>

                          <div>
                            <span>
                              CHECK-OUT
                            </span>

                            <strong>
                              {formatDate(
                                booking.checkOut
                              )}
                            </strong>
                          </div>

                          <div>
                            <span>
                              GUESTS
                            </span>

                            <strong>
                              {booking.guests}{" "}
                              {Number(
                                booking.guests
                              ) === 1
                                ? "guest"
                                : "guests"}
                            </strong>
                          </div>

                          <div>
                            <span>
                              TOTAL
                            </span>

                            <strong>
                              {money(
                                booking.totalAmount
                              )}
                            </strong>
                          </div>

                        </div>

                        {/* BOOKING ID */}

                        <small className="booking-id">
                          Booking ID:{" "}
                          {booking._id}
                        </small>

                      </div>

                    </article>
                  );
                })}

              </div>
            )}

          </div>

          {/* =========================
              ACTIONS
          ========================= */}

          <div className="account-actions">

            <Link
              to="/rooms"
              className="btn btn-dark"
            >
              Book a stay
              <ArrowRight size={17} />
            </Link>

            <button
              className="account-logout"
              onClick={logout}
              type="button"
            >
              <LogOut size={17} />
              Sign out
            </button>

          </div>

        </section>

      </main>
    </Layout>
  );
}