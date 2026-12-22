export function filterResources(resources, { search = "", type = "all" } = {}) {
  const list = Array.isArray(resources) ? resources : [];
  const query = search.trim().toLowerCase();
  const normalizedType = String(type || "all").toLowerCase();

  return list.filter((res) => {
    if (normalizedType !== "all") {
      const resType = String(res.type || "").toLowerCase();
      if (resType !== normalizedType) {
        return false;
      }
    }

    if (!query) return true;

    return (
      res.name?.toLowerCase().includes(query) ||
      res.type?.toLowerCase().includes(query) ||
      res.location?.toLowerCase().includes(query) ||
      res.description?.toLowerCase().includes(query)
    );
  });
}

