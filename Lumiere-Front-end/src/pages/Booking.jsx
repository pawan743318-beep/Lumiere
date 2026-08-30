import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  ShieldCheck,
} from "lucide-react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import Layout from "../components/Layout";
import API from "../api";

const money = (n) =>
  `₹${Number(n).toLocaleString("en-IN")}`;

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] =
    useState(false);

  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [booking, setBooking] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    checkIn: "2026-09-12",
    checkOut: "2026-09-14",
    guests: "2",
    specialRequests: "",
  });

  // --------------------------------------------------
  // GET ROOM
  // --------------------------------------------------

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);
        setError("");

        const response =
          await API.get(`/rooms/${id}`);

        setRoom(response.data);
      } catch (err) {
        console.error(err);

        setError(
          err.response?.data?.message ||
            "Failed to load room."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRoom();
  }, [id]);

  // --------------------------------------------------
  // HANDLE FORM INPUT
  // --------------------------------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // --------------------------------------------------
  // SUBMIT BOOKING
  // --------------------------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!room) {
      setError("Room information is missing.");
      return;
    }

    if (!room._id) {
      setError("Invalid room ID.");
      return;
    }

    // Check dates
    const checkInDate = new Date(form.checkIn);
    const checkOutDate = new Date(form.checkOut);

    if (checkOutDate <= checkInDate) {
      setError(
        "Check-out date must be after check-in date."
      );
      return;
    }

    try {
      setBookingLoading(true);

      const guestName =
        `${form.firstName} ${form.lastName}`.trim();

      // ------------------------------------------------
      // SEND BOOKING TO BACKEND
      // ------------------------------------------------

      const response = await API.post(
        "/bookings",
        {
          roomId: room._id,

          guestName,

          guestEmail: form.email,

          guestPhone: form.phone,

          checkIn: form.checkIn,

          checkOut: form.checkOut,

          guests: Number(form.guests),

          specialRequests:
            form.specialRequests,
        }
      );

      console.log(
        "Booking created:",
        response.data
      );

      setBooking(response.data.booking);

      // Only show confirmation after
      // backend successfully creates booking
      setDone(true);

    } catch (err) {
      console.error(
        "Booking error:",
        err
      );

      // If JWT/authentication failed
      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        setError(
          "Please login before making a reservation."
        );
        return;
      }

      setError(
        err.response?.data?.message ||
          "Booking failed. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  // --------------------------------------------------
  // LOADING ROOM
  // --------------------------------------------------

  if (loading) {
    return (
      <Layout>
        <main className="page booking-page">
          <div className="container">
            <p>Loading room...</p>
          </div>
        </main>
      </Layout>
    );
  }

  // --------------------------------------------------
  // ROOM ERROR
  // --------------------------------------------------

  if (error && !room) {
    return (
      <Layout>
        <main className="page booking-page">
          <div className="container">
            <h2>{error}</h2>

            <Link to="/rooms">
              Back to rooms
            </Link>
          </div>
        </main>
      </Layout>
    );
  }

  if (!room) {
    return (
      <Layout>
        <main className="page booking-page">
          <div className="container">
            <h2>Room not found</h2>

            <Link to="/rooms">
              Back to rooms
            </Link>
          </div>
        </main>
      </Layout>
    );
  }

  // --------------------------------------------------
  // ROOM IMAGES
  // --------------------------------------------------

  const images =
    room.images?.length > 0
      ? room.images
      : room.image
        ? [room.image]
        : [];

  const imageUrl =
    images.length > 0
      ? images[0].startsWith("http")
        ? images[0]
        : `https://lumiere-backend-f2nd.onrender.com${images[0]}`
      : FALLBACK_IMAGE;

  // --------------------------------------------------
  // PRICE CALCULATION
  // --------------------------------------------------

  const checkIn = new Date(form.checkIn);
  const checkOut = new Date(form.checkOut);

  let nights = 2;

  if (
    form.checkIn &&
    form.checkOut &&
    checkOut > checkIn
  ) {
    nights = Math.ceil(
      (checkOut - checkIn) /
        (1000 * 60 * 60 * 24)
    );
  }

  const roomTotal =
    Number(room.price) * nights;

  const taxes = Math.round(
    roomTotal * 0.12
  );

  const total = roomTotal + taxes;

  // --------------------------------------------------
  // CONFIRMATION PAGE
  // --------------------------------------------------

  if (done) {
    return (
      <Layout>
        <main className="page confirmation">
          <div className="confirm-card">

            <div className="check">
              <Check />
            </div>

            <span className="eyebrow">
              RESERVATION CONFIRMED
            </span>

            <h1>
              Your stay is{" "}
              <em>reserved.</em>
            </h1>

            <p>
              Thank you. Your reservation has
              been successfully received.
            </p>

            <div className="confirm-room">

              <img
                src={imageUrl}
                alt={room.name}
              />

              <div>

                <b>{room.name}</b>

                <span>
                  {form.checkIn} —{" "}
                  {form.checkOut}
                </span>

                <span>
                  {form.guests} guests ·{" "}
                  {nights} nights
                </span>

                {booking?._id && (
                  <span>
                    Booking ID:{" "}
                    {booking._id}
                  </span>
                )}

              </div>

            </div>

            <Link
              className="btn dark-btn"
              to="/"
            >
              Back to Lumière
            </Link>

          </div>
        </main>
      </Layout>
    );
  }

  // --------------------------------------------------
  // BOOKING PAGE
  // --------------------------------------------------

  return (
    <Layout>
      <main className="page booking-page">

        {/* BREADCRUMB */}

        <div className="container crumbs">

          <Link
            to={`/rooms/${room._id}`}
          >
            ← {room.name}
          </Link>

        </div>

        <div className="container booking-grid">

          {/* ================================
              BOOKING FORM
          ================================= */}

          <form
            className="booking-form"
            onSubmit={handleSubmit}
          >

            <span className="eyebrow">
              YOUR RESERVATION
            </span>

            <h1>
              Make it{" "}
              <em>yours.</em>
            </h1>

            {/* FORM GRID */}

            <div className="form-grid">

              {/* FIRST NAME */}

              <label>
                First name

                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  placeholder="Your first name"
                />
              </label>

              {/* LAST NAME */}

              <label>
                Last name

                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Your last name"
                />
              </label>

              {/* EMAIL */}

              <label>
                Email

                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  type="email"
                  placeholder="you@example.com"
                />
              </label>

              {/* PHONE */}

              <label>
                Phone

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  type="tel"
                  placeholder="+91"
                />
              </label>

              {/* CHECK IN */}

              <label>
                Check-in

                <input
                  name="checkIn"
                  value={form.checkIn}
                  onChange={handleChange}
                  required
                  type="date"
                />
              </label>

              {/* CHECK OUT */}

              <label>
                Check-out

                <input
                  name="checkOut"
                  value={form.checkOut}
                  onChange={handleChange}
                  required
                  type="date"
                />
              </label>

            </div>

            {/* GUESTS */}

            <label>
              Guests

              <select
                name="guests"
                value={form.guests}
                onChange={handleChange}
              >

                {Array.from(
                  {
                    length: Math.min(
                      Number(room.capacity) || 4,
                      20
                    ),
                  },
                  (_, index) => {
                    const count =
                      index + 1;

                    return (
                      <option
                        key={count}
                        value={count}
                      >
                        {count}{" "}
                        {count === 1
                          ? "guest"
                          : "guests"}
                      </option>
                    );
                  }
                )}

              </select>
            </label>

            {/* SPECIAL REQUESTS */}

            <label>
              Special requests

              <textarea
                name="specialRequests"
                value={
                  form.specialRequests
                }
                onChange={handleChange}
                placeholder="Anything we can arrange for you?"
              />
            </label>

            {/* ERROR */}

            {error && (
              <div className="form-message error">
                {error}
              </div>
            )}

            {/* SUBMIT */}

            <button
              className="btn dark-btn submit"
              type="submit"
              disabled={bookingLoading}
            >

              {bookingLoading
                ? "Confirming reservation..."
                : "Confirm reservation"}

              {!bookingLoading && (
                <ArrowRight />
              )}

            </button>

          </form>

          {/* ================================
              BOOKING SUMMARY
          ================================= */}

          <aside className="booking-summary">

            <img
              src={imageUrl}
              alt={room.name}
            />

            <div>

              <span className="eyebrow">
                {room.type}
              </span>

              <h3>
                {room.name}
              </h3>

              {/* ROOM PRICE */}

              <div className="sum">

                <span>
                  {nights}{" "}
                  {nights === 1
                    ? "night"
                    : "nights"}
                </span>

                <b>
                  {money(roomTotal)}
                </b>

              </div>

              {/* TAXES */}

              <div className="sum">

                <span>
                  Taxes & fees
                </span>

                <b>
                  {money(taxes)}
                </b>

              </div>

              <hr />

              {/* TOTAL */}

              <div className="sum total">

                <span>
                  Total
                </span>

                <b>
                  {money(total)}
                </b>

              </div>

              <p>
                <ShieldCheck />

                Free cancellation up to
                48 hours before arrival.
              </p>

            </div>

          </aside>

        </div>

      </main>
    </Layout>
  );
}