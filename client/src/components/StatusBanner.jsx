export default function StatusBanner({ variant = "muted", message }) {
  if (!message) return null;

  const className =
    variant === "error"
      ? "error-text"
      : variant === "loading"
        ? "status-text"
        : "muted";

  return (
    <p className={className} role={variant === "error" ? "alert" : "status"}>
      {message}
    </p>
  );
}
