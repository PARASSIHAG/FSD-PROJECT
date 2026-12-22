export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="muted">
          &copy; {year} Campus Resource &amp; Event Hub
        </p>
        <p className="muted">
          Built with React, Express &amp; MongoDB
        </p>
      </div>
    </footer>
  );
}
