export function formatDateTime(value, fallback = "TBA") {
  if (!value) return fallback;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;

  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatTimeRange(startTime, endTime) {
  const start = formatDateTime(startTime, "");
  const end = formatDateTime(endTime, "");

  if (start && end) return `${start} – ${end}`;
  return start || end || "Time TBA";
}
