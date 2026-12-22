import { useEffect, useState } from "react";
import EventCard from "../components/EventCard.jsx";
import { fetchEvents, toggleEventRsvp } from "../api/events.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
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

  const query = search.trim().toLowerCase();
  const filteredEvents = query
    ? events.filter(
        (ev) =>
          ev.title?.toLowerCase().includes(query) ||
          ev.category?.toLowerCase().includes(query) ||
          ev.location?.toLowerCase().includes(query) ||
          ev.description?.toLowerCase().includes(query)
      )
    : events;

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Events</h1>
          <p className="muted">Discover workshops, seminars, and student meetups.</p>
        </div>

        <input
          type="search"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search events"
        />
      </div>

      {loading && <p className="status-text">Loading events...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && filteredEvents.length === 0 && (
        <p className="muted">No events found matching your search.</p>
      )}

      <div className="card-grid">
        {filteredEvents.map((ev) => (
          <EventCard
            key={ev._id}
            event={ev}
            user={user}
            busy={busyId === ev._id}
            onToggleRsvp={handleRsvp}
          />
        ))}
      </div>
    </section>
  );
}
