export function filterEvents(events, { search = "", upcomingOnly = false } = {}) {
  const list = Array.isArray(events) ? events : [];
  const query = search.trim().toLowerCase();
  const now = Date.now();

  return list.filter((ev) => {
    if (upcomingOnly && ev.date) {
      const eventTime = new Date(ev.date).getTime();
      if (!Number.isNaN(eventTime) && eventTime < now) {
        return false;
      }
    }

    if (!query) return true;

    return (
      ev.title?.toLowerCase().includes(query) ||
      ev.category?.toLowerCase().includes(query) ||
      ev.location?.toLowerCase().includes(query) ||
      ev.description?.toLowerCase().includes(query)
    );
  });
}
