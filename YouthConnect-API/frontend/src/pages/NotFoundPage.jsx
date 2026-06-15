import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="status-panel">
      <h1>Screen not found</h1>
      <p>The route does not exist in the YouthConnect portal.</p>
      <Link className="primary-button" to="/dashboard">Return to dashboard</Link>
    </section>
  );
}
