import { useEffect, useMemo, useState } from "react";
import API from "../api";
import Layout from "../components/Layout";
import BookingBar from "../components/BookingBar";
import RoomCard from "../components/RoomCard";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [f, setF] = useState("All");
  const [s, setS] = useState("Recommended");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await API.get("/rooms");
        setRooms(response.data);
      } catch (error) {
        console.error("Failed to fetch rooms:", error);
        setError("Unable to load rooms right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const list = useMemo(() => {
    let x =
      f === "All"
        ? rooms
        : rooms.filter((r) => r.type === f);

    if (s === "Price low") {
      x = [...x].sort((a, b) => a.price - b.price);
    }

    if (s === "Price high") {
      x = [...x].sort((a, b) => b.price - a.price);
    }

    return x;
  }, [rooms, f, s]);

  return (
    <Layout>
      <main className="page">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">LUMIÈRE COLLECTION</span>

            <h1>
              Rooms & <em>Suites</em>
            </h1>

            <p>
              Thoughtfully designed spaces, made for deep rest
              and easy living.
            </p>
          </div>
        </section>

        <div className="container rooms-content">
          <BookingBar compact />

          <div className="filter-row">
            <div>
              {["All", "Deluxe", "Suite", "Executive", "Presidential"].map(
                (x) => (
                  <button
                    className={f === x ? "active" : ""}
                    onClick={() => setF(x)}
                    key={x}
                  >
                    {x}
                  </button>
                )
              )}
            </div>

            <select
              value={s}
              onChange={(e) => setS(e.target.value)}
            >
              <option>Recommended</option>
              <option>Price low</option>
              <option>Price high</option>
            </select>
          </div>

          {loading && (
            <div className="rooms-status">
              Loading rooms...
            </div>
          )}

          {error && (
            <div className="rooms-status">
              {error}
            </div>
          )}

          {!loading && !error && list.length === 0 && (
            <div className="rooms-status">
              <h3>No rooms available</h3>
              <p>
                Our rooms and suites will appear here once
                they are added.
              </p>
            </div>
          )}

          {!loading && !error && list.length > 0 && (
            <div className="room-grid large">
              {list.map((room) => (
                <RoomCard
                  key={room._id}
                  room={room}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </Layout>
  );
}