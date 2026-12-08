import { Link } from "react-router-dom";

export default function Dashboard({ jobs, requests, onUpdateRequest, onWithdraw, profile, saved = [] }) {
  const myJobs = jobs.filter((job) => job.posterName === profile.name && !job.id.startsWith("sample-"));
  const incoming = requests.filter(
    (request) => request.status !== "withdrawn" && myJobs.some((job) => job.id === request.jobId)
  );
  const myRequests = requests.filter((request) => request.seekerName === profile.name);
  const count = (status) => myRequests.filter((r) => r.status === status).length;

  return (
    <section className="section page-section">
      <span className="eyebrow">YOUR JOBIFY SPACE</span>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-intro">Manage your applications, saved jobs and listings.</p>

      <div className="stat-row">
        <div className="stat"><strong>{myRequests.length}</strong><span>Applications</span></div>
        <div className="stat"><strong>{count("pending")}</strong><span>Pending</span></div>
        <div className="stat"><strong>{count("approved")}</strong><span>Approved</span></div>
        <div className="stat"><Link to="/saved"><strong>{saved.length}</strong><span>Saved jobs</span></Link></div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>My applications</h2>
          {myRequests.length === 0 ? (
            <p className="muted">You haven't applied to anything yet. <Link className="text-link" to="/jobs">Browse jobs</Link></p>
          ) : myRequests.map((request) => {
            const job = jobs.find((item) => item.id === request.jobId);
            return (
              <div className="dashboard-item" key={request.id}>
                <div>
                  <strong>{job ? <Link to={`/jobs/${job.id}`}>{job.title}</Link> : "Opportunity"}</strong>
                  <p className="muted small">Applied {new Date(request.createdAt).toLocaleDateString()}</p>
                  {request.status === "approved" && <p className="approved-contact">Poster number: {job?.phone || "No number supplied"}</p>}
                </div>
                <div className="request-actions">
                  <span className={`status-pill ${request.status}`}>{request.status}</span>
                  {request.status === "pending" && (
                    <button className="button button-small button-outline" onClick={() => onWithdraw(request.id)}>Withdraw</button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="dashboard-card">
          <h2>Requests for your posts</h2>
          {incoming.length === 0 ? <p className="muted">No one has requested your opportunities yet.</p> : incoming.map((request) => {
            const job = jobs.find((item) => item.id === request.jobId);
            return (
              <div className="request-item" key={request.id}>
                <div>
                  <strong>{request.seekerName}</strong>
                  <p className="muted small">Requested: {job?.title}</p>
                  {request.message && <p className="small">“{request.message}”</p>}
                </div>
                {request.status === "pending" ? (
                  <div className="request-actions">
                    <button className="button button-small" onClick={() => onUpdateRequest(request.id, "approved")}>Approve</button>
                    <button className="button button-small button-danger" onClick={() => onUpdateRequest(request.id, "declined")}>Decline</button>
                  </div>
                ) : <span className={`status-pill ${request.status}`}>{request.status}</span>}
              </div>
            );
          })}
          <p className="form-footnote">Approving a request authorizes the accepted person to see your phone number.</p>
        </div>

        <div className="dashboard-card">
          <h2>Your opportunities</h2>
          {myJobs.length === 0 ? <p className="muted">You haven't posted anything yet.</p> : myJobs.map((job) => (
            <div className="dashboard-item" key={job.id}>
              <div><strong><Link to={`/jobs/${job.id}`}>{job.title}</Link></strong><p className="muted small">{job.type} · {job.locationType}</p></div>
              <span className="status-pill open">Open</span>
            </div>
          ))}
          <Link to="/post" className="text-link">＋ Post an opportunity</Link>
        </div>
      </div>
    </section>
  );
}
