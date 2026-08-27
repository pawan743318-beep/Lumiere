import { CalendarDays, Minus, Plus, Search, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function BookingBar({ compact = false }) {
  const nav = useNavigate();
  const [g, setG] = useState(2);
  return (
    <div className={"booking-bar " + (compact ? "compact" : "")}>
      <label>
        <CalendarDays />
        <span>CHECK IN</span>
        <input type="date" defaultValue="2026-09-12" />
      </label>
      <label>
        <CalendarDays />
        <span>CHECK OUT</span>
        <input type="date" defaultValue="2026-09-14" />
      </label>
      <div className="guest-box">
        <Users />
        <span>GUESTS</span>
        <div>
          <button onClick={() => setG(Math.max(1, g - 1))}>
            <Minus />
          </button>
          <b>{g}</b>
          <button onClick={() => setG(Math.min(6, g + 1))}>
            <Plus />
          </button>
        </div>
      </div>
      <button className="booking-submit" onClick={() => nav("/rooms")}>
        <Search /> Find a room
      </button>
    </div>
  );
}
