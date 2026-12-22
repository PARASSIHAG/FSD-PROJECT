import { Link } from "react-router-dom";

export default function ResourceCard({ resource }) {
  return (
    <article className="card">
      <div className="card-top">
        <h2>{resource.name}</h2>
        <span className="badge">{resource.type}</span>
      </div>
      <p className="muted">{resource.location}</p>
      <p>{resource.description}</p>
      <p className="meta">Capacity: {resource.capacity}</p>
      <Link to={`/bookings?resource=${resource._id}`} className="card-link">
        Book resource
      </Link>
    </article>
  );
}
