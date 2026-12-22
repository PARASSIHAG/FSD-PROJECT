import { useEffect, useMemo, useState } from "react";
import ResourceCard from "../components/ResourceCard.jsx";
import StatusBanner from "../components/StatusBanner.jsx";
import { fetchResources } from "../api/resources.js";
import { filterResources } from "../utils/resourceFilter.js";

export default function ResourcesPage() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetchResources()
      .then((data) =>
        setResources(Array.isArray(data) ? data : data.resources || [])
      )
      .catch((err) => setError(err.message || "Failed to load resources"))
      .finally(() => setLoading(false));
  }, []);

  const resourceTypes = useMemo(() => {
    const types = new Set(
      resources.map((res) => res.type).filter(Boolean)
    );
    return Array.from(types).sort((a, b) => a.localeCompare(b));
  }, [resources]);

  const filteredResources = filterResources(resources, {
    search,
    type: typeFilter,
  });

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Campus Resources</h1>
          <p className="muted">Browse study rooms, labs, and equipment available to book.</p>
        </div>

        <div className="filter-bar">
          <input
            type="search"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search resources"
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter resources by type"
          >
            <option value="all">All types</option>
            {resourceTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && <StatusBanner variant="loading" message="Loading resources..." />}
      <StatusBanner variant="error" message={error} />

      {!loading && !error && filteredResources.length === 0 && (
        <StatusBanner
          variant="muted"
          message="No resources match your search or type filter."
        />
      )}

      <div className="card-grid">
        {filteredResources.map((res) => (
          <ResourceCard key={res._id} resource={res} />
        ))}
      </div>
    </section>
  );
}
