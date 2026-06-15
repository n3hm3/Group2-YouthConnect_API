import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getJobs } from "../api/client.js";
import { useAuth } from "../state/AuthContext.jsx";

export default function JobsPage() {
  const { canPostJobs } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getJobs()
      .then(setJobs)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <div className="page-header">
        <div>
          <div className="page-kicker">REST collection</div>
          <h1>Vacancy listings</h1>
        </div>
        {canPostJobs && (
          <Link className="primary-button" to="/jobs/new">
            <Plus size={18} />
            New job
          </Link>
        )}
      </div>

      {loading && <div className="status-panel">Loading listings...</div>}
      {error && <div className="alert">{error}</div>}
      {!loading && !error && jobs.length === 0 && <div className="status-panel">No vacancies have been posted yet.</div>}
      <div className="jobs-grid">
        {jobs.map((job) => (
          <Link className="job-card" to={`/jobs/${job.id}`} key={job.id}>
            <span>{job.company}</span>
            <h2>{job.title}</h2>
            <p>{job.location}</p>
            <small>{job.salary_range || "Salary not disclosed"}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}
