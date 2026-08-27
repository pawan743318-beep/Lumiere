import {
  ArrowRight,
  ChevronDown,
  ConciergeBell,
  Sparkles,
  Utensils,
  Waves,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import Layout from "../components/Layout";
import BookingBar from "../components/BookingBar";
import RoomCard from "../components/RoomCard";
import API from "../api";

import { testimonials } from "../data/rooms";

export default function Home() {
  const [rooms, setRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await API.get("/rooms");

        setRooms(response.data || []);
      } catch (error) {
        console.error(
          "Failed to fetch rooms:",
          error
        );
      } finally {
        setLoadingRooms(false);
      }
    };

    fetchRooms();
  }, []);

  return (
    <Layout>
      <main>

        {/* =========================
            HERO
        ========================== */}

        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-shade" />

          <div className="container hero-content">
            <span className="eyebrow light">
              KOLKATA · INDIA
            </span>

            <h1>
              Stay somewhere
              <br />
              <em>beautiful.</em>
            </h1>

            <p>
              A modern sanctuary shaped by calm spaces,
              considered details and the art of making
              you feel at home.
            </p>

            <div className="hero-actions">
              <Link
                className="btn light-btn"
                to="/rooms"
              >
                Explore rooms <ArrowRight />
              </Link>

              <Link
                className="hero-discover"
                to="/experience"
              >
                Discover Lumière <ChevronDown />
              </Link>
            </div>
          </div>

          <div className="container hero-book">
            <BookingBar />
          </div>
        </section>

        {/* =========================
            INTRO
        ========================== */}

        <section className="section intro container">
          <div className="section-num">
            01 — WELCOME
          </div>

          <div className="split-copy">
            <h2>
              Luxury, <em>without</em>
              <br />
              the noise.
            </h2>

            <div>
              <p>
                Lumière is a boutique hotel for people
                who appreciate the quieter side of luxury.
                Natural textures, warm light, generous
                rooms and service that knows when to step
                in — and when to simply let you be.
              </p>

              <Link
                className="text-arrow"
                to="/rooms"
              >
                Discover our rooms <ArrowRight />
              </Link>
            </div>
          </div>
        </section>

        {/* =========================
            ROOMS
        ========================== */}

        <section className="section rooms-preview">
          <div className="container">

            <div className="section-head">
              <div>
                <span className="eyebrow">
                  02 — STAY
                </span>

                <h2>
                  Rooms made for
                  <br />
                  <em>slow mornings.</em>
                </h2>
              </div>

              <Link
                className="text-arrow"
                to="/rooms"
              >
                View all rooms <ArrowRight />
              </Link>
            </div>

            <div className="room-grid">

              {loadingRooms ? (
                <p>Loading rooms...</p>
              ) : rooms.length === 0 ? (
                <p>
                  No rooms available yet.
                </p>
              ) : (
                rooms
                  .slice(0, 3)
                  .map((room) => (
                    <RoomCard
                      key={room._id}
                      room={room}
                    />
                  ))
              )}

            </div>

          </div>
        </section>

        {/* =========================
            EXPERIENCE
        ========================== */}

        <section className="experience-teaser">
          <div className="experience-teaser-image" />

          <div className="experience-teaser-copy">
            <span className="eyebrow light">
              03 — EXPERIENCE
            </span>

            <h2>
              Everything you need.
              <br />
              <em>Nothing you don't.</em>
            </h2>

            <p>
              From a quiet morning by the pool to a
              late dinner prepared by our kitchen,
              every part of your stay is designed to
              feel effortless.
            </p>

            <div className="amenities">
              <span>
                <Waves />
                Infinity Pool
              </span>

              <span>
                <Utensils />
                All-day Dining
              </span>

              <span>
                <Sparkles />
                Wellness Studio
              </span>

              <span>
                <ConciergeBell />
                24h Concierge
              </span>
            </div>

            <Link
              className="light-arrow"
              to="/experience"
            >
              Explore the experience <ArrowRight />
            </Link>
          </div>
        </section>

        {/* =========================
            CONTACT
        ========================== */}

        <section className="section contact-teaser container">
          <div className="contact-image" />

          <div>
            <span className="eyebrow">
              04 — GET IN TOUCH
            </span>

            <h2>
              Before you arrive,
              <br />
              <em>say hello.</em>
            </h2>

            <p>
              Have a question about your stay,
              a special request or simply want to
              know what awaits? Our team would love
              to hear from you.
            </p>

            <Link
              className="text-arrow"
              to="/contact"
            >
              Contact Lumière <ArrowRight />
            </Link>
          </div>
        </section>

        {/* =========================
            QUOTE
        ========================== */}

        <section className="quote-section">
          <div className="container">
            <span>
              THE LUMIÈRE NOTE
            </span>

            <blockquote>
              “The kind of place you leave already
              planning your next visit.”
            </blockquote>
          </div>
        </section>

        {/* =========================
            TESTIMONIALS
        ========================== */}

        <section className="section testimonials container">
          <span className="eyebrow">
            05 — GUEST NOTES
          </span>

          <h2>
            Kind words from
            <br />
            <em>our guests.</em>
          </h2>

          <div className="testimonial-grid">
            {testimonials.map((t, i) => (
              <article key={i}>
                <div className="stars">
                  ★★★★★
                </div>

                <p>
                  “{t.quote}”
                </p>

                <b>
                  {t.name}
                </b>

                <small>
                  {t.role}
                </small>
              </article>
            ))}
          </div>
        </section>

      </main>
    </Layout>
  );
}