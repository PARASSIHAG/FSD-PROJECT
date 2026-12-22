const STATUS_CONFIG = {
  pending: { label: "Pending", variant: "pending" },
  approved: { label: "Approved", variant: "approved" },
  cancelled: { label: "Cancelled", variant: "cancelled" },
};

export function getBookingStatusMeta(status) {
  const key = String(status || "").toLowerCase();
  return STATUS_CONFIG[key] || { label: status || "Unknown", variant: "default" };
}

export function canCancelBooking(status) {
  const key = String(status || "").toLowerCase();
  return key !== "cancelled";
}
