import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    document.title = "Roster · Page not found";
  }, []);

  return (
    <div className="app-shell">
      <div className="page-header">
        <div>
          <h1 className="page-title">404</h1>
          <p className="page-sub">This page isn't in the ledger.</p>
        </div>
      </div>
      <Link to="/" className="btn btn-ghost">
        ← Back to web
      </Link>
    </div>
  );
}
