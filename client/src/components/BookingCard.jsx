import { canCancelBooking, getBookingStatusMeta } from "../utils/bookingStatus.js";

export default function BookingCard({ booking, onCancel }) {
  const statusMeta = getBookingStatusMeta(booking.status);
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
        <span className={`badge badge--${statusMeta.variant}`}>
          {statusMeta.label}
        </span>
      </div>
      <p className="muted">
        {startLabel}
        {startLabel && endLabel ? " – " : ""}
        {endLabel}
      </p>
      <p>{booking.purpose}</p>
      {canCancelBooking(booking.status) && (
        <button type="button" onClick={() => onCancel(booking._id)}>
          Cancel Booking
        </button>
      )}
    </article>
  );
}
