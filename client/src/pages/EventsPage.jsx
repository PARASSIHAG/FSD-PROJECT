import { useEffect, useState } from "react";
import { fetchEvents, toggleEventRsvp } from "../api/events.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  const loadEvents = () => {
    setLoading(true);
    setError("");

    fetchEvents()
      .then((data) => setEvents(Array.isArray(data) ? data : data.events || []))
      .catch((err) => setError(err.message || "Failed to load events"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleRsvp = async (eventId) => {
    setBusyId(eventId);
    setError("");
    try {
      const updated = await toggleEventRsvp(eventId);
      setEvents((prev) =>
        prev.map((ev) => (ev._id === eventId ? updated.event || updated : ev))
      );
    } catch (err) {
      setError(err.message || "Could not update RSVP");
    } finally {
      setBusyId("");
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Events</h1>
          <p className="muted">Discover workshops, seminars, and student meetups.</p>
        </div>
      </div>

      {loading && <p className="status-text">Loading events...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && events.length === 0 && (
        <p className="muted">No upcoming events right now.</p>
      )}

      <div className="card-grid">
        {events.map((ev) => {
          const attendees = Array.isArray(ev.attendees) ? ev.attendees : [];
          const isGoing = user
            ? attendees.some((a) => (typeof a === "string" ? a === user._id : a._id === user._id))
            : false;

          return (
            <article key={ev._id} className="card">
              <div className="card-top">
                <h2>{ev.title}</h2>
                {ev.category && <span className="badge">{ev.category}</span>}
              </div>
              <p className="muted">
                {ev.date ? new Date(ev.date).toLocaleString() : "Date TBA"}
                {ev.location ? ` · ${ev.location}` : ""}
              </p>
              <p>{ev.description}</p>
              <p className="meta">Attendees: {attendees.length}</p>

              {user ? (
                <button
                  type="button"
                  disabled={busyId === ev._id}
                  onClick={() => handleRsvp(ev._id)}
                >
                  {busyId === ev._id
                    ? "Updating..."
                    : isGoing
                      ? "Cancel RSVP"
                      : "RSVP"}
                </button>
              ) : (
                <p className="muted">Sign in to RSVP</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
