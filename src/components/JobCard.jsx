import { useState } from "react";
import { Link } from "react-router-dom";

export default function JobCard({ job, onAccept, requests = [], profile, saved = [], onToggleSave }) {
  const [notice, setNotice] = useState("");
  const myRequest = requests.find(
    (request) =>
      request.jobId === job.id &&
      request.seekerName === profile?.name &&
      request.status !== "withdrawn"
  );
  const isSaved = saved.includes(job.id);

  function handleAccept() {
    if (!onAccept) return;
    const result = onAccept(job.id);
    setNotice(result.message);
  }

  return (
    <article className="job-card">
      <div className="card-topline">
        <span className="tag">{job.type}</span>
        <span className="card-topline-right">
          <span className="muted small">{job.locationType}</span>
          {onToggleSave && (
            <button
              type="button"
              className={`bookmark ${isSaved ? "saved" : ""}`}
              onClick={() => onToggleSave(job.id)}
              aria-pressed={isSaved}
              aria-label={isSaved ? "Remove from saved" : "Save job"}
            >
              {isSaved ? "★" : "☆"}
            </button>
          )}
        </span>
      </div>
      <h3><Link to={`/jobs/${job.id}`}>{job.title}</Link></h3>
      <p className="job-description">{job.description}</p>
      <div className="job-meta">
        <span>{job.category}</span>
        <span>{job.location}</span>
      </div>
      <div className="card-bottom">
        <div>
          <strong className="price">{job.budget || "Negotiable"}</strong>
          <p className="muted small">Posted by {job.posterName}</p>
        </div>
        {myRequest ? (
          <span className={`status-pill ${myRequest.status}`}>{myRequest.status}</span>
        ) : (
          <button className="button button-small" onClick={handleAccept}>Accept</button>
        )}
      </div>
      {notice && <p className="notice">{notice}</p>}
    </article>
  );
}
