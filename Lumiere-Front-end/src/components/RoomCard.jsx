import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const money = (n) =>
  `₹${Number(n).toLocaleString("en-IN")}`;

export default function RoomCard({ room }) {
  const imagePath =
    room.images?.length > 0
      ? room.images[0]
      : room.image;

  const imageUrl = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : `https://lumiere-backend-f2nd.onrender.com${imagePath}`
    : "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85";

  return (
    <Link
      className="room-card"
      to={`/rooms/${room._id}`}
    >
      <div className="room-photo">
        <img
          src={imageUrl}
          alt={room.name}
        />

        <span>{room.type}</span>

        <i>
          <ArrowUpRight />
        </i>
      </div>

      <div className="room-meta">
        <div>
          <h3>{room.name}</h3>

          <p>
            {room.beds} · Up to {room.capacity} guests
          </p>
        </div>

        <div>
          <strong>{money(room.price)}</strong>
          <small>/ night</small>
        </div>
      </div>
    </Link>
  );
}