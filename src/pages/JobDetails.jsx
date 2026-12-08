import { useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function JobDetails({ jobs, requests, profile, saved, onToggleSave, onApply }) {
  const { id } = useParams();
  const job = jobs.find((item) => item.id === id);
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  if (!job) {
    return (
      <section className="section page-section">
        <div className="empty-state">This opportunity could not be found. <Link className="text-link" to="/jobs">Back to jobs</Link></div>
      </section>
    );
  }

  const myRequest = requests.find(
    (r) => r.jobId === job.id && r.seekerName === profile.name && r.status !== "withdrawn"
  );
  const isOwner = job.posterName === profile.name;
  const isSaved = saved.includes(job.id);

  function submit(event) {
    event.preventDefault();
    const result = onApply(job.id, message);
    setNotice(result.message);
    if (result.ok) setMessage("");
  }

  return (
    <section className="section page-section">
      <Link className="text-link" to={job.type === "Service" ? "/services" : "/jobs"}>← Back</Link>
      <div className="detail-head">
        <div>
          <span className="tag">{job.type}</span>
          <h1 className="page-title">{job.title}</h1>
          <p className="muted">Posted by {job.posterName} · {new Date(job.createdAt).toLocaleDateString()}</p>
        </div>
        <button type="button" className="button button-outline" onClick={() => onToggleSave(job.id)} aria-pressed={isSaved}>
          {isSaved ? "★ Saved" : "☆ Save"}
        </button>
      </div>

      <div className="detail-grid">
        <div className="dashboard-card">
          <h2>About this opportunity</h2>
          <p className="detail-text">{job.description}</p>
          <div className="detail-facts">
            <div><span className="muted small">Budget</span><strong>{job.budget || "Negotiable"}</strong></div>
            <div><span className="muted small">Category</span><strong>{job.category}</strong></div>
            <div><span className="muted small">Work type</span><strong>{job.locationType}</strong></div>
            <div><span className="muted small">Location</span><strong>{job.location}</strong></div>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Apply</h2>
          {isOwner ? (
            <p className="muted">This is your own listing.</p>
          ) : myRequest ? (
            <>
              <p>Your application status: <span className={`status-pill ${myRequest.status}`}>{myRequest.status}</span></p>
              {myRequest.message && <p className="muted small">Your message: {myRequest.message}</p>}
              {myRequest.status === "approved" && <p className="approved-contact">Poster number: {job.phone || "No number supplied"}</p>}
            </>
          ) : (
            <form className="apply-form" onSubmit={submit}>
              <label>
                Message to the poster (optional)
                <textarea rows="4" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell them why you're a good fit..." />
              </label>
              <p className="muted small">Applying as {profile.name || "Guest"}. {profile.phone ? "" : "Add your phone number in Profile so the poster can reach you after approval."}</p>
              <button className="button button-full" type="submit">Send application</button>
            </form>
          )}
          {notice && <p className="notice">{notice}</p>}
          <p className="form-footnote">The poster's number is shown only after they approve your request.</p>
        </div>
      </div>
    </section>
  );
}
