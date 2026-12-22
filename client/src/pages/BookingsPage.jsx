import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { cancelBooking, createBooking, fetchBookings } from "../api/bookings.js";
import { fetchResources } from "../api/resources.js";

export default function BookingsPage() {
  const [searchParams] = useSearchParams();
  const initialResource = searchParams.get("resource") || "";

  const [bookings, setBookings] = useState([]);
  const [resources, setResources] = useState([]);
  const [resourceId, setResourceId] = useState(initialResource);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [purpose, setPurpose] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadData = () => {
    setLoading(true);
    setError("");

    Promise.all([fetchBookings(), fetchResources()])
      .then(([bookingData, resourceData]) => {
        setBookings(Array.isArray(bookingData) ? bookingData : bookingData.bookings || []);
        const list = Array.isArray(resourceData) ? resourceData : resourceData.resources || [];
        setResources(list);
        if (!resourceId && list.length > 0) {
          setResourceId(list[0]._id);
        }
      })
      .catch((err) => setError(err.message || "Failed to load bookings"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await createBooking({
        resource: resourceId,
        startTime,
        endTime,
        purpose,
      });
      setPurpose("");
      setStartTime("");
      setEndTime("");
      loadData();
    } catch (err) {
      setError(err.message || "Could not create booking");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async (id) => {
    setError("");
    try {
      await cancelBooking(id);
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: "cancelled" } : b))
      );
    } catch (err) {
      setError(err.message || "Could not cancel booking");
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>My Bookings</h1>
          <p className="muted">Reserve campus resources and manage your requests.</p>
        </div>
      </div>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit} className="card stack-form">
        <h2>New Booking</h2>
        <label>
          Resource
          <select
            value={resourceId}
            onChange={(e) => setResourceId(e.target.value)}
            required
          >
            <option value="">Select a resource</option>
            {resources.map((r) => (
              <option key={r._id} value={r._id}>
                {r.name} ({r.type})
              </option>
            ))}
          </select>
        </label>

        <label>
          Start time
          <input
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </label>

        <label>
          End time
          <input
            type="datetime-local"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </label>

        <label>
          Purpose
          <input
            type="text"
            placeholder="Club meeting, workshop, lab session..."
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            required
          />
        </label>

        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Booking"}
        </button>
      </form>

      {loading && <p className="status-text">Loading bookings...</p>}

      {!loading && bookings.length === 0 && (
        <p className="muted">You have no bookings yet.</p>
      )}

      <div className="card-grid">
        {bookings.map((b) => (
          <article key={b._id} className="card">
            <div className="card-top">
              <h2>{b.resource?.name || "Resource"}</h2>
              <span className="badge">{b.status}</span>
            </div>
            <p className="muted">
              {b.startTime ? new Date(b.startTime).toLocaleString() : ""} –{" "}
              {b.endTime ? new Date(b.endTime).toLocaleString() : ""}
            </p>
            <p>{b.purpose}</p>
            {b.status !== "cancelled" && (
              <button type="button" onClick={() => handleCancel(b._id)}>
                Cancel Booking
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
