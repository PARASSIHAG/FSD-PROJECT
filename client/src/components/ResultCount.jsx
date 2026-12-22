export default function ResultCount({ count, singular, plural }) {
  const label = count === 1 ? singular : plural;

  return (
    <p className="muted result-count">
      Showing {count} {label}
    </p>
  );
}
