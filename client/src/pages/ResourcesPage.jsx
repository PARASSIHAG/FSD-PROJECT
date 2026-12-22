import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchResources } from "../api/resources.js";

export default function ResourcesPage() {
  const [resources, setResources] = useState([]);
  const [typeFilter, setTypeFilter] = useState("");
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

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Resources</h1>
          <p className="muted">Browse halls, labs, and shared equipment.</p>
        </div>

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

      {loading && <p className="status-text">Loading resources...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && resources.length === 0 && (
        <p className="muted">No resources found for this filter.</p>
      )}

      <div className="card-grid">
        {resources.map((item) => (
          <article key={item._id} className="card">
            <div className="card-top">
              <h2>{item.name}</h2>
              <span className="badge">{item.type}</span>
            </div>
            <p className="muted">{item.location}</p>
            <p>{item.description}</p>
            <p className="meta">Capacity: {item.capacity}</p>
            <Link to={`/bookings?resource=${item._id}`} className="card-link">
              Book resource
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
