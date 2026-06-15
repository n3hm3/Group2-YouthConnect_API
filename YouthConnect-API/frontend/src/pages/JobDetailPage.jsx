import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteJob, getJob, updateJob } from "../api/client.js";
import JobForm from "../components/JobForm.jsx";
import { useAuth } from "../state/AuthContext.jsx";

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const canManage = job && (user?.role === "admin" || user?.id === job.owner_id);

  useEffect(() => {
    getJob(id)
      .then(setJob)
      .catch((err) => setError(err.message));
  }, [id]);

  async function handleUpdate(payload) {
    setBusy(true);
    setError("");
    try {
      const updated = await updateJob(id, payload);
      setJob(updated);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    setError("");
    try {
      await deleteJob(id);
      navigate("/jobs");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (error && !job) {
    return <div className="alert">{error}</div>;
  }

  if (!job) {
    return <div className="status-panel">Loading vacancy...</div>;
  }

  return (
    <section>
      <Link className="text-link" to="/jobs">Back to jobs</Link>
      <div className="detail-header">
        <div>
          <div className="page-kicker">{job.company}</div>
          <h1>{job.title}</h1>
          <p>{job.location} · {job.salary_range || "Salary not disclosed"}</p>
        </div>
        {canManage && (
          <div className="button-row">
            <button className="secondary-button" onClick={() => setEditing((value) => !value)}>
              <Pencil size={17} />
              {editing ? "Cancel" : "Edit"}
            </button>
            <button className="danger-button" onClick={handleDelete} disabled={busy}>
              <Trash2 size={17} />
              Delete
            </button>
          </div>
        )}
      </div>
      {error && <div className="alert">{error}</div>}
      {editing ? (
        <JobForm initialValue={job} submitLabel="Save changes" onSubmit={handleUpdate} disabled={busy} />
      ) : (
        <div className="description-panel">
          <h2>Opportunity brief</h2>
          <p>{job.description}</p>
        </div>
      )}
    </section>
  );
}
