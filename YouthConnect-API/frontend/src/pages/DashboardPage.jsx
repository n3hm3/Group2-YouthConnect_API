import { Link } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";

export default function DashboardPage() {
  const { user, canPostJobs } = useAuth();

  return (
    <section>
      <div className="page-kicker">Operations dashboard</div>
      <h1>Industrial youth employment pipeline.</h1>
      <div className="metrics-grid">
        <div className="metric">
          <span>Session</span>
          <strong>JWT secured</strong>
        </div>
        <div className="metric">
          <span>Role</span>
          <strong>{user?.role}</strong>
        </div>
        <div className="metric">
          <span>Access</span>
          <strong>{canPostJobs ? "Can post jobs" : "Browse only"}</strong>
        </div>
      </div>
      <div className="action-band">
        <div>
          <h2>Vacancy control</h2>
          <p>View predictable REST resources, inspect listings, and manage authorized vacancies.</p>
        </div>
        <div className="button-row">
          <Link className="primary-button" to="/jobs">View jobs</Link>
          {canPostJobs && <Link className="secondary-button" to="/jobs/new">Post vacancy</Link>}
        </div>
      </div>
    </section>
  );
}
