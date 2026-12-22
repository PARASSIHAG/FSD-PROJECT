import { useEffect, useState } from "react";
import ResourceCard from "../components/ResourceCard.jsx";
import { fetchResources } from "../api/resources.js";

export default function ResourcesPage() {
  const [resources, setResources] = useState([]);
  const [typeFilter, setTypeFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetchResources(typeFilter ? { type: typeFilter } : {})
      .then((data) => setResources(Array.isArray(data) ? data : data.resources || []))
      .catch((err) => setError(err.message || "Failed to load resources"))
      .finally(() => setLoading(false));
  }, [typeFilter]);

  const query = search.trim().toLowerCase();
  const filteredResources = query
    ? resources.filter(
        (item) =>
          item.name?.toLowerCase().includes(query) ||
          item.location?.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query)
      )
    : resources;

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Resources</h1>
          <p className="muted">Browse halls, labs, and shared equipment.</p>
        </div>

        <div className="filter-bar">
          <input
            type="search"
            placeholder="Search by name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search resources"
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by resource type"
          >
            <option value="">All types</option>
            <option value="hall">Halls</option>
            <option value="lab">Labs</option>
            <option value="equipment">Equipment</option>
          </select>
        </div>
      </div>

      {loading && <p className="status-text">Loading resources...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && filteredResources.length === 0 && (
        <p className="muted">No resources found matching your filters.</p>
      )}

      <div className="card-grid">
        {filteredResources.map((item) => (
          <ResourceCard key={item._id} resource={item} />
        ))}
      </div>
    </section>
  );
}
