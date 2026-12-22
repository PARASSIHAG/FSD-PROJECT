import { formatDateTime } from "../utils/formatDate.js";

export default function EventCard({ event, user, busy, onToggleRsvp }) {
  const attendees = Array.isArray(event.attendees) ? event.attendees : [];
  const isGoing = user
    ? attendees.some((a) => (typeof a === "string" ? a === user._id : a._id === user._id))
    : false;

  return (
    <article className="card">
      <div className="card-top">
        <h2>{event.title}</h2>
        {event.category && <span className="badge">{event.category}</span>}
      </div>
      <p className="muted">
        {formatDateTime(event.date, "Date TBA")}
        {event.location ? ` · ${event.location}` : ""}
      </p>
      <p>{event.description}</p>
      <p className="meta">Attendees: {attendees.length}</p>

      {user ? (
        <button
          type="button"
          disabled={busy}
          onClick={() => onToggleRsvp(event._id)}
        >
          {busy ? "Updating..." : isGoing ? "Cancel RSVP" : "RSVP"}
        </button>
      ) : (
        <p className="muted">Sign in to RSVP</p>
      )}
    </article>
  );
}
