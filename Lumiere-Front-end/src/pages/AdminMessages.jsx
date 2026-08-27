import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Mail,
  RefreshCw,
  User,
  Phone,
  Clock3,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../api";

export default function AdminMessages() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  // ==========================
  // AUTH CHECK
  // ==========================

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login", { replace: true });
      return;
    }

    fetchMessages();
  }, []);

  // ==========================
  // FETCH MESSAGES
  // ==========================

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/contact");

      setMessages(response.data || []);
    } catch (err) {
      console.error("Messages error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load guest messages."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // FORMAT DATE
  // ==========================

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <Layout>
      <main className="admin-page">

        {/* ==========================
            HEADER
        ========================== */}

        <section className="add-room-hero">
          <div className="container">

            <Link
              to="/admin"
              className="back-link"
            >
              <ArrowLeft size={16} />
              Back to dashboard
            </Link>

            <span className="eyebrow">
              GUEST COMMUNICATION
            </span>

            <h1>
              Guest{" "}
              <em>messages.</em>
            </h1>

            <p>
              View enquiries and messages
              sent by your guests.
            </p>

          </div>
        </section>

        {/* ==========================
            CONTENT
        ========================== */}

        <section className="container admin-content">

          <div className="admin-section">

            {/* HEADER */}

            <div className="admin-section-head">

              <div>
                <span className="eyebrow">
                  CONTACT ENQUIRIES
                </span>

                <h2>
                  Guest messages
                </h2>
              </div>

              <button
                className="admin-refresh"
                onClick={fetchMessages}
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

            {/* ERROR */}

            {error && (
              <div className="admin-error">
                {error}
              </div>
            )}

            {/* LOADING */}

            {loading ? (
              <div className="admin-empty">

                <RefreshCw
                  size={24}
                  className="spin"
                />

                <p>
                  Loading messages...
                </p>

              </div>
            ) : messages.length === 0 ? (

              /* EMPTY */

              <div className="admin-empty">

                <div className="admin-empty-icon">
                  <Mail size={28} />
                </div>

                <h3>
                  No messages yet
                </h3>

                <p>
                  Guest enquiries sent
                  through the contact page
                  will appear here.
                </p>

              </div>

            ) : (

              /* MESSAGE LIST */

              <div className="admin-booking-list">

                {messages.map((message) => (

                  <div
                    className="admin-booking"
                    key={message._id}
                  >

                    {/* ICON */}

                    <div className="admin-booking-icon">
                      <Mail size={21} />
                    </div>

                    {/* GUEST */}

                    <div className="admin-booking-info">

                      <span className="booking-label">
                        GUEST
                      </span>

                      <h3>
                        {message.name ||
                          "Guest"}
                      </h3>

                      <p>
                        {message.email ||
                          "No email"}
                      </p>

                      {message.phone && (
                        <p>
                          {message.phone}
                        </p>
                      )}

                    </div>

                    {/* SUBJECT */}

                    <div className="admin-booking-room">

                      <span className="booking-label">
                        SUBJECT
                      </span>

                      <strong>
                        {message.subject ||
                          "General enquiry"}
                      </strong>

                    </div>

                    {/* MESSAGE */}

                    <div className="admin-booking-dates">

                      <span className="booking-label">
                        MESSAGE
                      </span>

                      <strong>
                        {message.message ||
                          "No message"}
                      </strong>

                    </div>

                    {/* DATE */}

                    <div className="admin-booking-guests">

                      <span className="booking-label">
                        RECEIVED
                      </span>

                      <strong>
                        <Clock3 size={15} />
                        {formatDate(
                          message.createdAt
                        )}
                      </strong>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </section>

      </main>
    </Layout>
  );
}