import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BookingCard from "../components/BookingCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import StatusBanner from "../components/StatusBanner.jsx";
import { cancelBooking, createBooking, fetchBookings } from "../api/bookings.js";
import { fetchResources } from "../api/resources.js";
import { validateBookingInput } from "../utils/bookingValidation.js";

export default function BookingsPage() {
  const [searchParams] = useSearchParams();
  const initialResource = searchParams.get("resource") || "";

  const [bookings, setBookings] = useState([]);
  const [resources, setResources] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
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
    setError("");

    const validationError = validateBookingInput({
      resource: resourceId,
      startTime,
      endTime,
      purpose,
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);

    try {
      await createBooking({
        resource: resourceId,
        startTime,
        endTime,
        purpose: purpose.trim(),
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

  const visibleBookings =
    statusFilter === "all"
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  return (
    <section className="page">
      <PageHeader
        title="My Bookings"
        subtitle="Reserve campus resources and manage your requests."
      >
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter bookings by status"
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </PageHeader>

      <StatusBanner variant="error" message={error} />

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

      {loading && <StatusBanner variant="loading" message="Loading bookings..." />}

      {!loading && visibleBookings.length === 0 && (
        <StatusBanner
          variant="muted"
          message="No bookings match the selected status."
        />
      )}

      <div className="card-grid">
        {visibleBookings.map((b) => (
          <BookingCard key={b._id} booking={b} onCancel={handleCancel} />
        ))}
      </div>
    </section>
  );
}
