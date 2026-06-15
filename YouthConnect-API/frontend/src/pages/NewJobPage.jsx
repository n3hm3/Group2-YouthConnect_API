import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { createJob } from "../api/client.js";
import JobForm from "../components/JobForm.jsx";
import { useAuth } from "../state/AuthContext.jsx";

export default function NewJobPage() {
  const navigate = useNavigate();
  const { canPostJobs } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!canPostJobs) {
    return <Navigate to="/jobs" replace />;
  }

  async function handleSubmit(payload) {
    setBusy(true);
    setError("");
    try {
      const job = await createJob(payload);
      navigate(`/jobs/${job.id}`);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <section>
      <Link className="text-link" to="/jobs">Back to jobs</Link>
      <div className="page-kicker">Employer console</div>
      <h1>Post a new vacancy.</h1>
      {error && <div className="alert">{error}</div>}
      <JobForm submitLabel="Publish vacancy" onSubmit={handleSubmit} disabled={busy} />
    </section>
  );
}
