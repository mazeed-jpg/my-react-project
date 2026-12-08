import { useState } from "react";

export default function JobCard({ job, onAccept, requests = [], profile }) {
  const [notice, setNotice] = useState("");
  const myRequest = requests.find(
    (request) => request.jobId === job.id && request.seekerName === profile?.name
  );

  function handleAccept() {
    if (!onAccept) return;
    const result = onAccept(job.id);
    setNotice(result.message);
  }

  return (
    <article className="job-card">
      <div className="card-topline">
        <span className="tag">{job.type}</span>
        <span className="muted small">{job.locationType}</span>
      </div>
      <h3>{job.title}</h3>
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