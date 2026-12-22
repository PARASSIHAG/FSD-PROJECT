import { canCancelBooking, getBookingStatusMeta } from "../utils/bookingStatus.js";
import { formatTimeRange } from "../utils/formatDate.js";

export default function BookingCard({ booking, onCancel }) {
  const statusMeta = getBookingStatusMeta(booking.status);

  return (
    <article className="card">
      <div className="card-top">
        <h2>{booking.resource?.name || "Resource"}</h2>
        <span className={`badge badge--${statusMeta.variant}`}>
          {statusMeta.label}
        </span>
      </div>
      <p className="muted">{formatTimeRange(booking.startTime, booking.endTime)}</p>
      <p>{booking.purpose}</p>
      {canCancelBooking(booking.status) && (
        <button type="button" onClick={() => onCancel(booking._id)}>
          Cancel Booking
        </button>
      )}
    </article>
  );
}
