import { useEffect, useState } from "react";
import EventCard from "../components/EventCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ResultCount from "../components/ResultCount.jsx";
import StatusBanner from "../components/StatusBanner.jsx";
import { fetchEvents, toggleEventRsvp } from "../api/events.js";
import { useAuth } from "../context/AuthContext.jsx";
import { filterEvents } from "../utils/eventFilter.js";

export default function EventsPage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [upcomingOnly, setUpcomingOnly] = useState(false);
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

  const filteredEvents = filterEvents(events, { search, upcomingOnly });

  return (
    <section className="page">
      <PageHeader
        title="Campus Events"
        subtitle="Discover workshops, seminars, and student meetups."
      >
        <input
          type="search"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search events"
        />

        <label className="checkbox-inline">
          <input
            type="checkbox"
            checked={upcomingOnly}
            onChange={(e) => setUpcomingOnly(e.target.checked)}
          />
          Upcoming only
        </label>
      </PageHeader>

      {loading && <StatusBanner variant="loading" message="Loading events..." />}
      <StatusBanner variant="error" message={error} />

      {!loading && !error && filteredEvents.length === 0 && (
        <StatusBanner
          variant="muted"
          message="No events found matching your filters."
        />
      )}

      {!loading && !error && filteredEvents.length > 0 && (
        <ResultCount
          count={filteredEvents.length}
          singular="event"
          plural="events"
        />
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
