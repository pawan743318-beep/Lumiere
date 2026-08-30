import {
  ArrowRight,
  BedDouble,
  Check,
  Sparkles,
  Users,
} from "lucide-react";
import {
  Link,
  useParams,
} from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api";

const money = (n) =>
  `₹${Number(n).toLocaleString("en-IN")}`;

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85";

export default function RoomDetails() {
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);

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

  if (loading) {
    return (
      <Layout>
        <main className="page detail-page">
          <div className="container">
            <p>Loading room...</p>
          </div>
        </main>
      </Layout>
    );
  }

  if (error || !room) {
    return (
      <Layout>
        <main className="page detail-page">
          <div className="container">
            <h2>
              {error || "Room not found"}
            </h2>

            <Link to="/rooms">
              Back to rooms
            </Link>
          </div>
        </main>
      </Layout>
    );
  }

  const images =
    room.images?.length > 0
      ? room.images
      : room.image
        ? [room.image]
        : [];

  const imageUrls =
    images.length > 0
      ? images.map((image) =>
          image.startsWith("http")
            ? image
            : `https://lumiere-backend-f2nd.onrender.com${image}`
        )
      : [FALLBACK_IMAGE];

  return (
    <Layout>
      <main className="page detail-page">

        {/* BREADCRUMBS */}

        <div className="container crumbs">
          <Link to="/rooms">
            Rooms
          </Link>

          <span>/</span>

          <span>{room.name}</span>
        </div>

        {/* ROOM */}

        <section className="container detail-grid">

          {/* GALLERY */}

          <div className="detail-gallery">

            <img
              src={imageUrls[0]}
              alt={room.name}
            />

            {imageUrls.length > 1 && (
              <div>
                {imageUrls
                  .slice(1, 4)
                  .map(
                    (image, index) => (
                      <img
                        key={image}
                        src={image}
                        alt={`${room.name} ${
                          index + 2
                        }`}
                      />
                    )
                  )}
              </div>
            )}

          </div>

          {/* INFORMATION */}

          <div className="detail-info">

            <span className="eyebrow">
              {room.type} ROOM
            </span>

            <h1>
              {room.name}
            </h1>

            <p className="lead">
              {room.description}
            </p>

            <div className="specs">

              <span>
                <BedDouble />
                {room.beds}
              </span>

              <span>
                <Users />
                Up to {room.capacity} guests
              </span>

              <span>
                <Sparkles />
                Lumière collection
              </span>

            </div>

            <div className="price">

              <div>
                <strong>
                  {money(room.price)}
                </strong>

                <small>
                  {" "}
                  / night
                </small>
              </div>

              <Link
                className="btn dark-btn"
                to={`/booking/${room._id}`}
              >
                Reserve this room
                <ArrowRight />
              </Link>

            </div>

            {/* AMENITIES */}

            {room.amenities?.length > 0 && (
              <div className="features">

                <h4>
                  Included with your stay
                </h4>

                {room.amenities.map(
                  (amenity) => (
                    <span
                      key={amenity}
                    >
                      <Check />
                      {amenity}
                    </span>
                  )
                )}

              </div>
            )}

          </div>

        </section>

        {/* DETAILS */}

        <section className="detail-bottom container">

          <span className="eyebrow">
            THE DETAILS
          </span>

          <h2>
            Designed around
            <br />
            <em>
              your comfort.
            </em>
          </h2>

          <p>
            Natural materials, soft linens,
            warm lighting and carefully
            selected details make this room
            feel immediately familiar. Your
            stay includes complimentary
            high-speed Wi-Fi, daily
            housekeeping and access to the
            pool and wellness studio.
          </p>

        </section>

      </main>
    </Layout>
  );
}