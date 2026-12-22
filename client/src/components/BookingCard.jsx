export default function BookingCard({ booking, onCancel }) {
  const startLabel = booking.startTime
    ? new Date(booking.startTime).toLocaleString()
    : "";
  const endLabel = booking.endTime
    ? new Date(booking.endTime).toLocaleString()
    : "";

  return (
    <article className="card">
      <div className="card-top">
        <h2>{booking.resource?.name || "Resource"}</h2>
        <span className="badge">{booking.status}</span>
      </div>
      <p className="muted">
        {startLabel}
        {startLabel && endLabel ? " – " : ""}
        {endLabel}
      </p>
      <p>{booking.purpose}</p>
      {booking.status !== "cancelled" && (
        <button type="button" onClick={() => onCancel(booking._id)}>
          Cancel Booking
        </button>
      )}
    </article>
  );
}
