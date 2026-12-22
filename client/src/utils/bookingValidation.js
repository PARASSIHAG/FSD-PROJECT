export function validateBookingInput({ resource, startTime, endTime, purpose }) {
  if (!resource) {
    return "Please select a campus resource.";
  }

  if (!startTime || !endTime) {
    return "Please provide both start and end times.";
  }

  const start = new Date(startTime);
  const end = new Date(endTime);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return "Please enter valid booking dates.";
  }

  if (end <= start) {
    return "End time must be after start time.";
  }

  if (!purpose || !purpose.trim()) {
    return "Please enter the purpose for this booking.";
  }

  return "";
}
